import { useState } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, Loader, Copy, Check } from 'lucide-react';
import ViewBreadcrumb from '../ui/ViewBreadcrumb.jsx';

const STATUS = { IDLE: 'idle', SENDING: 'sending', SUCCESS: 'success', ERROR: 'error' };
const OWNER_EMAIL = 'davidabe600@gmail.com';

const FIELDS = [
  { key: 'name',    label: 'name',    type: 'text',  placeholder: 'e.g. Sarah from Acme Corp' },
  { key: 'email',   label: 'email',   type: 'email', placeholder: 'your@email.com'             },
];

export default function ContactView({ openTab }) {
  const [form,   setForm]   = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState(STATUS.IDLE);
  const [errMsg, setErrMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (status === STATUS.ERROR) {
      setStatus(STATUS.IDLE);
      setErrMsg('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable
    }
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrMsg('All fields are required.');
      setStatus(STATUS.ERROR);
      return;
    }

    setStatus(STATUS.SENDING);
    setErrMsg('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
        signal:  controller.signal,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        if (data?.error) throw new Error(data.error);
        if (res.status === 429) {
          throw new Error('Too many requests. Please wait a moment or email directly.');
        }
        throw new Error('Server error. Please try again or email directly.');
      }

      if (!data?.ok) {
        throw new Error('Unexpected response from server. Please try again or email directly.');
      }

      setStatus(STATUS.SUCCESS);
      setForm({ name: '', email: '', message: '', company: '' });
    } catch (err) {
      if (err.name === 'AbortError') {
        setErrMsg('Request timed out. Please try again or email directly.');
      } else {
        setErrMsg(err.message || 'Something went wrong. Please email directly.');
      }
      setStatus(STATUS.ERROR);
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <ViewBreadcrumb file="contact.json" onBack={openTab ? () => openTab('readme') : undefined} />
        <h1 className="text-2xl font-bold text-[#e6edf3] flex items-center gap-2">
          <Mail size={20} className="text-[#58a6ff]" />
          Get In Touch
        </h1>
        <p className="text-[#8b949e] text-sm mt-1 font-mono">
          Open to roles, freelance work, and collaborations.
        </p>
      </div>

      {/* ADR-style info card */}
      <div className="bg-[#010409] border border-[#30363d] rounded-lg p-4 font-mono text-sm space-y-1.5 overflow-x-auto">
        <p className="text-[#6e7681]" style={{ fontSize: '10px' }}>// contact.json · powered by a Node.js serverless function</p>
        <p><span className="text-[#bc8cff]">endpoint:</span>  <span className="text-[#58a6ff]">POST /api/contact</span></p>
        <p><span className="text-[#bc8cff]">runtime:</span>   <span className="text-[#c9d1d9]">Node.js · Vercel Serverless</span></p>
        <p><span className="text-[#bc8cff]">transport:</span> <span className="text-[#c9d1d9]">Resend API → davidabe600@gmail.com</span></p>
        <p><span className="text-[#bc8cff]">response:</span>  <span className="text-[#3fb950]">{`{ ok: true }`}</span></p>
      </div>

      {/* Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        noValidate
        className="space-y-4"
      >

        {/* Honeypot field (hidden from humans, visible to bots) */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            type="text"
            name="company"
            tabIndex="-1"
            autoComplete="off"
            value={form.company || ''}
            onChange={e => handleChange('company', e.target.value)}
          />
        </div>

        {/* Name + Email */}
        {FIELDS.map(({ key, label, type, placeholder }) => (
          <div key={key}>
            <label
              htmlFor={`contact-${key}`}
              className="block font-mono text-[#6e7681] mb-1.5"
              style={{ fontSize: '11px' }}
            >
              <span className="text-[#3fb950]">const</span>{' '}
              <span className="text-[#c9d1d9]">{label}</span>{' '}
              <span className="text-[#6e7681]">=</span>
            </label>
            <input
              id={`contact-${key}`}
              type={type}
              required
              aria-invalid={status === STATUS.ERROR && !form[key].trim()}
              value={form[key]}
              onChange={e => handleChange(key, e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="w-full bg-[#010409] border border-[#30363d] rounded-md px-4 py-2.5 text-sm font-mono text-[#e6edf3] placeholder-[#484f58] focus:border-[#1f6feb] focus:ring-1 focus:ring-[#1f6feb]/40 transition-colors outline-none"
            />
          </div>
        ))}

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[#6e7681] mb-1.5"
            style={{ fontSize: '11px' }}
          >
            <span className="text-[#3fb950]">const</span>{' '}
            <span className="text-[#c9d1d9]">message</span>{' '}
            <span className="text-[#6e7681]">=</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            aria-invalid={status === STATUS.ERROR && !form.message.trim()}
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about the role, project, or collaboration..."
            className="w-full bg-[#010409] border border-[#30363d] rounded-md px-4 py-2.5 text-sm font-mono text-[#e6edf3] placeholder-[#484f58] focus:border-[#1f6feb] focus:ring-1 focus:ring-[#1f6feb]/40 transition-colors outline-none resize-none"
          />
          <p className="font-mono text-[#6e7681] mt-1" style={{ fontSize: '10px' }}>
            Tip: Ctrl + Enter to send
          </p>
        </div>

        {/* Status feedback */}
        {status === STATUS.SUCCESS && (
          <div role="status" className="flex items-center gap-2 bg-[#1b3a2d] border border-[#2ea043] rounded-md px-4 py-3 animate-view-enter">
            <CheckCircle size={14} className="text-[#3fb950] shrink-0" />
            <p className="font-mono text-[#3fb950] text-sm">
              Message sent! I&apos;ll get back to you within 24 hours.
            </p>
          </div>
        )}

        {status === STATUS.ERROR && (
          <div role="alert" className="flex items-center gap-2 bg-[#3d1212] border border-[#ff7b72]/40 rounded-md px-4 py-3 animate-view-enter">
            <AlertCircle size={14} className="text-[#ff7b72] shrink-0" />
            <p className="font-mono text-[#ff7b72] text-sm">{errMsg}</p>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={status === STATUS.SENDING}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#1f6feb] hover:bg-[#388bfd] disabled:bg-[#21262d] disabled:text-[#6e7681] text-white rounded-md font-mono text-sm transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#58a6ff]"
        >
          {status === STATUS.SENDING ? (
            <>
              <Loader size={14} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={14} />
              Send Message
            </>
          )}
        </button>

        {/* Direct email fallback + Copy */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[#6e7681]" style={{ fontSize: '10px' }}>
          <span>Or email directly:</span>
          <a
            href={`mailto:${OWNER_EMAIL}`}
            className="text-[#58a6ff] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb] rounded"
          >
            {OWNER_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] rounded text-[#c9d1d9] transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1f6feb]"
          >
            {copied ? (
              <>
                <Check size={10} className="text-[#3fb950]" />
                <span className="text-[#3fb950]">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={10} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
