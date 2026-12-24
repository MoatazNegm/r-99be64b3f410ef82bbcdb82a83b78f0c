// Extract of components/OrderManagement.tsx. Change only the lines between the region markers.

// inside the component, at the top (a new helper for the banners may be declared here):
//==== region r01-message-state ====
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info' | 'warning', text: string, textAr?: string } | null>(null);
  // Banner text: a message with an Arabic text shows it in its own right-to-left block under the English.
  const bannerText = (m: { text: string, textAr?: string }) => m.textAr ? (
    <div>
      {m.text && <span className="text-xs font-bold uppercase">{m.text}</span>}
      <p dir="rtl" className="text-xs font-bold">{m.textAr}</p>
    </div>
  ) : <span className="text-xs font-bold uppercase">{m.text}</span>;
//==== end r01-message-state ====

// in the save handler: the body of its `catch (err: any) { ... }`:
//==== region r02-save-error ====
      // Saved from an old copy: the form stays as typed; only the list is reloaded, so opening the record again gives the current copy.
      if (err && err.code === 'STALE_COPY') {
        setMessage({ type: 'error', text: err.message || '', textAr: err.errorAr });
        await fetchData();
        return;
      }
      // Show the server's reason for a refusal; the data layer passes the server's error text in err.message.
      // The server's text is shown as it is; the bare words only when it sent none.
      const reason = err && err.message ? String(err.message) : '';
      setMessage({ type: 'error', text: reason || 'Transaction failed.' });
//==== end r02-save-error ====

// in the JSX: the message banner above the record form:
//==== region r03-form-banner ====
          {message && (
            <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in slide-in-from-top-4 ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
              message.type === 'info' ? 'bg-blue-50 border-blue-100 text-blue-700' :
              message.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-rose-50 border-rose-100 text-rose-700'
              }`} data-message-type={message.type}>
              <i className={`fa-solid ${message.type === 'success' ? 'fa-circle-check' : (message.type === 'error' || message.type === 'warning') ? 'fa-triangle-exclamation' : 'fa-circle-info'}`}></i>
              {bannerText(message)}
            </div>
          )}
//==== end r03-form-banner ====

// in the JSX: the message banner above the second form (same `message` state):
//==== region r04-second-banner ====
              {message && (
                <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in slide-in-from-top-4 ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-rose-50 border-rose-100 text-rose-700'}`}>
                  <i className={`fa-solid ${message.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
                  {bannerText(message)}
                </div>
              )}
//==== end r04-second-banner ====
