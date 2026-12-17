import React, { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { VocabPrepGroup, VocabPrepItem } from '../../../types/course';
import { resolveText } from '../../../lib/i18n';
import { useLessonWording } from '../../../lib/socialWording';
import { useSpeechIntent } from '../../../lib/useSpeechIntent';
import { speak } from '../../../lib/speech';
import { useLearnerVoiceGender } from '../../../../voicePreference';
import { GlyphSvg, renderRichInline, renderUnderlinedExample, type VocabPrepProps } from '../StudyBlocks';
import latte from './latte.svg?no-inline';
import iced from './iced.svg';
import cups from './cups.svg?no-inline';
import milk from './milk.svg?no-inline';
import espresso from './espresso.svg';
import pastry from './pastry.svg?no-inline';
import takeaway from './takeaway.svg';
import displayCase from './case.svg';
import driveThru from './window.svg';
import './coffee-shop-menu.css';

// Pair the questions a barista asks together. The last group is two short
// lists: the pastry case, then how you want to take your order.
type Row =
  | { headings: VocabPrepGroup[] }
  | { terms: VocabPrepItem[] };

function menuRows(groups: VocabPrepGroup[]): Row[] {
  const rows: Row[] = [];
  const [sizes, drinks, dairy, extras, counter] = groups;
  function pair(headings: VocabPrepGroup[], left: VocabPrepItem[], right: VocabPrepItem[]) {
    rows.push({ headings });
    for (let i = 0; i < Math.max(left.length, right.length); i++) {
      rows.push({ terms: [left[i], right[i]].filter(Boolean) });
    }
  }
  pair([drinks, sizes], drinks.items, sizes.items);
  pair([dairy, extras], dairy.items, extras.items);
  const split = Math.ceil(counter.items.length / 2);
  pair([counter], counter.items.slice(0, split), counter.items.slice(split));
  return rows;
}

const menuArt: Record<string, string> = {
  'small': cups + '#small', 'medium': cups + '#medium', 'large': cups + '#large',
  'iced': iced, 'cold brew': iced, 'light ice': iced,
  'whole milk': milk, 'oat milk': milk + '#oat', 'almond milk': milk + '#almond', 'a splash of': milk,
  'extra shot': espresso, 'americano': espresso, 'drip coffee': espresso, 'decaf': espresso,
  'whipped cream': latte + '#cream',
  'pastry case': displayCase, 'warmed up': pastry + '#warm', 'sold out of': pastry + '#empty',
  'to go': takeaway, 'drive-thru': driveThru,
};

export function CoffeeShopMenu({ block, lang, highlightedLineId, hideTitle }: VocabPrepProps) {
  const rows = menuRows(block.groups);
  const words = block.groups.flatMap(group => group.items);
  const ui = useLessonWording(lang);
  const warm = useSpeechIntent();
  const [voiceGender] = useLearnerVoiceGender();
  const [selectedId, select] = useState(() =>
    words.find(item => item.id === highlightedLineId)?.id ??
    (typeof window !== 'undefined' && window.matchMedia('(min-width: 761px)').matches
      ? words.find(item => item.en === 'latte')?.id : undefined)
  );
  const selected = words.find(item => item.id === selectedId);
  const [playing, setPlaying] = useState<string | null>(null);
  const stop = useRef<() => void>(undefined);
  const detail = useRef<HTMLDivElement>(null);
  const reveal = useRef(false);

  useEffect(() => () => stop.current?.(), []);
  useEffect(() => {
    if (highlightedLineId && words.some(item => item.id === highlightedLineId)) {
      select(highlightedLineId);
    }
  }, [highlightedLineId, block.groups]);

  // Moving the inline explanation can move the tapped row. Keep both in
  // sight without recentering the whole lesson or scrolling on first load.
  useLayoutEffect(() => {
    if (!reveal.current || !detail.current || !selectedId) return;
    reveal.current = false;
    const button = document.getElementById('line-' + selectedId);
    const viewport = detail.current.closest('.aw-viewport');
    if (!button || !viewport) return;
    const row = button.getBoundingClientRect();
    const example = detail.current.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    const head = (viewport.querySelector('.ip-mode-bar')?.getBoundingClientRect().bottom ?? bounds.top) + 8;
    const foot = bounds.bottom - 12;
    const inline = getComputedStyle(detail.current).position !== 'sticky';
    const bottom = inline ? example.bottom : row.bottom;
    if (row.top < head || bottom > foot) {
      viewport.scrollTop += Math.min(row.top - head, bottom > foot ? bottom - foot : 0);
    }
  }, [selectedId]);

  function audio(item: VocabPrepItem, kind: 'word' | 'example') {
    const id = item.id + '-' + kind;
    const text = kind === 'word' ? item.spokenText : item.exampleSpokenText || item.example;
    const finish = () => setPlaying(value => value === id ? null : value);
    return {
      ...warm(id, text, voiceGender),
      'data-playing': playing === id || undefined,
      onClick: () => {
        if (item.id !== selectedId) {
          reveal.current = true;
          select(item.id);
        }
        stop.current?.();
        setPlaying(id);
        stop.current = speak(text, { recordingId: id, voiceGender, onEnd: finish, onCancel: finish });
      },
    };
  }

  function close() {
    stop.current?.();
    setPlaying(null);
    document.getElementById('line-' + selectedId)?.focus({ preventScroll: true });
    select(undefined);
  }

  const title = resolveText(block.title, lang);
  const note = resolveText(block.note, lang).trim();
  return (
    <section id={block.id} aria-label={title} onKeyDown={event => {
      if (event.key === 'Escape' && selected) { event.preventDefault(); close(); }
    }}>
      {!hideTitle && <h3>{title}</h3>}
      <div className="cm-sheet" style={{ '--cm-rows': rows.length } as React.CSSProperties}>
        {rows.map((row, index) => {
          if ('headings' in row) {
            return (
              <div key={row.headings[0].id} className="cm-headings">
                {row.headings.map(group => (
                  <h4 key={group.id} id={group.id} lang={lang}>{resolveText(group.title, lang)}</h4>
                ))}
              </div>
            );
          }
          const openHere = selected && row.terms.includes(selected);
          return (
            <Fragment key={row.terms[0].id}>
              <div className="cm-row">
                {row.terms.map(item => {
                  const gloss = lang !== 'en' ? resolveText(item.shortGloss, lang).trim() : '';
                  return (
                    <button key={item.id} id={'line-' + item.id} type="button"
                      aria-describedby={block.groups.find(group => group.items.includes(item))?.id}
                      aria-pressed={item === selected}
                      aria-controls={item === selected ? 'cm-example' : undefined}
                      className={'cm-term' + (highlightedLineId === item.id ? ' is-focused-line' : '')}
                      {...audio(item, 'word')}>
                      <span>
                        <span lang="en">{item.en}</span>
                        {gloss && <small lang={lang}>{gloss}</small>}
                      </span>
                      <GlyphSvg name="speaker" size={15} />
                    </button>
                  );
                })}
              </div>
              {(openHere || (!selected && index === 1)) && (
                <div className={'cm-side' + (selected ? '' : ' is-empty')} id="cm-example"
                  ref={detail} aria-live="polite">
                  {selected ? (
                    <>
                      <button className="cm-close" type="button" aria-label={ui.close} onClick={close}>
                        <span aria-hidden="true">×</span>
                      </button>
                      <img className="cm-art" src={menuArt[selected.en] || latte} alt="" />
                      <div className="cm-meaning">
                        <button className="cm-repeat" type="button"
                          aria-label={ui.hearWordLabel + ': ' + selected.en} {...audio(selected, 'word')}>
                          <strong lang="en">{selected.en}</strong>
                          <GlyphSvg name="speaker" size={19} />
                        </button>
                        <div lang={lang}>{resolveText(selected.meaning, lang)}</div>
                      </div>
                      <button className="cm-sentence" type="button"
                        aria-label={ui.hearSentenceLabel + ': ' + selected.example}
                        {...audio(selected, 'example')}>
                        <span lang="en">“{renderUnderlinedExample(
                          selected.example, selected.exampleUnderline, selected.en
                        )}”</span>
                        <GlyphSvg name="speaker" size={17} />
                      </button>
                      {selected.usageNote && <div className="cm-note" lang={lang}>
                        {ui.tipLabel}: {resolveText(selected.usageNote, lang)}
                      </div>}
                    </>
                  ) : (
                    <>
                      <img className="cm-art" src={latte} alt="" />
                      <div lang={lang}>{ui.vocabPrepTapHint}</div>
                    </>
                  )}
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
      {note && <aside className="ar-note ar-shelf-note">
        <span className="ar-note-label">{ui.noteLabel}</span>
        <p className="ar-note-copy">{renderRichInline(note)}</p>
      </aside>}
    </section>
  );
}
