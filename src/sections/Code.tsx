import {useState, type FormEvent} from 'react';
import {m} from 'framer-motion';
import {code as text} from '../content';
import {FILE_NAME} from '../config';
import {Rise} from '../components/motion';
import {WrongCode, cleanCode, unlock} from '../components/unlock';

type State = 'ready' | 'busy' | 'done' | 'wrong' | 'failed';

/** After paying, the customer types the code from WhatsApp and gets the file. */
export const Code = () => {
  const [value, setValue] = useState('');
  const [state, setState] = useState<State>('ready');
  const [part, setPart] = useState(0);
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (state === 'busy') return;
    if (value.length !== 14) { setState('wrong'); return; }
    setPart(0);
    setState('busy');
    try {
      const url = URL.createObjectURL(await unlock(value, setPart));
      const a = document.createElement('a');
      a.href = url;
      a.download = FILE_NAME;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setState('done');
    } catch (err) { setState(err instanceof WrongCode ? 'wrong' : 'failed'); }
  };
  const bad = state === 'wrong' || state === 'failed';
  return (
    <section id="code" className="pb-20 md:pb-28">
      <div className="wrap">
        <Rise>
          <div className="dark-area grid items-center gap-8 rounded-[36px] bg-night p-7 text-white md:grid-cols-2 md:gap-16 md:p-14">
            <div>
              <h2 className="font-head text-[clamp(34px,4.5vw,50px)] leading-tight">{text.title}</h2>
              <p className="mt-3 text-[18px] text-white/75">{text.text}</p>
            </div>
            <form onSubmit={send} noValidate>
              <label htmlFor="code-input" className="font-semibold">{text.label}</label>
              <input
                id="code-input" dir="ltr" value={value} placeholder="XXXX-XXXX-XXXX" autoComplete="off" autoCapitalize="characters" spellCheck={false}
                aria-invalid={bad} aria-describedby="code-note" disabled={state === 'busy'}
                onChange={(e) => { setValue(cleanCode(e.target.value)); setState('ready'); }}
                className="mt-3 block min-h-[62px] w-full rounded-full border-2 border-white/45 bg-white/5 px-5 text-center font-num text-[clamp(17px,5vw,22px)] text-white placeholder:text-white/55"
              />
              <m.button type="submit" disabled={state === 'busy'} whileTap={{scale: 0.96}} className="mt-4 min-h-[60px] w-full rounded-full bg-yellow px-8 text-[19px] font-semibold text-night">
                {state === 'busy' ? <>{text.busy} <span dir="ltr" className="font-num">{Math.round(part * 100)}%</span></> : text.button}
              </m.button>
              <p id="code-note" role="status" className={`mt-4 min-h-[29px] text-center ${bad ? 'text-yellow' : 'text-white/75'}`}>{state === 'wrong' ? text.wrong : state === 'failed' ? text.failed : state === 'done' ? text.done : text.note}</p>
            </form>
          </div>
        </Rise>
      </div>
    </section>
  );
};
