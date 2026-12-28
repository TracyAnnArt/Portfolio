import type { Block } from '../../content/types';
import { Picture } from '../Picture';
import { Reveal } from '../Reveal';
import styles from './Blocks.module.css';

/** SUS score usually treated as average across products. */
const SUS_AVERAGE = 68;

interface Row {
  label: string;
  value: string;
  /** 0–1 share of the bar's track. */
  share: number;
}

/** Horizontal bars. Visual only: the same values are in the table for screen readers. */
function Bars({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <figure className={styles.chart} aria-hidden="true">
      <figcaption>{title}</figcaption>
      {rows.map((r) => (
        <div key={r.label} className={styles.row}>
          <div className={styles.rowLabel}>
            <span>{r.label}</span>
            <strong>{r.value}</strong>
          </div>
          <div className={styles.track}>
            <span className={styles.bar} style={{ width: `${r.share * 100}%` }} />
          </div>
        </div>
      ))}
    </figure>
  );
}

export function Usability({ block }: { block: Extract<Block, { type: 'usability' }> }) {
  const { tasks, sus } = block;
  const timed = tasks.flatMap((t) => (t.medianSeconds === undefined ? [] : [{ task: t.task, seconds: t.medianSeconds }]));
  const slowest = Math.max(...timed.map((t) => t.seconds), 1);
  const rated = tasks.some((t) => t.seq !== undefined);
  return (
    <Reveal className={styles.stack}>
      <div className={styles.text}>
        <h3>{block.heading ?? 'What I tested'}</h3>
        <p>{block.summary}</p>
        <p className={styles.meta}>
          {block.participants.length} participants · {block.date}
        </p>
      </div>
      <ul className={styles.chips} aria-label="Participants">
        {block.participants.map((p) => (
          <li key={p.id}>
            <strong>{p.id}</strong> · {p.profile}
          </li>
        ))}
      </ul>
      <ul className={styles.methods} aria-label="Methods">
        {block.methods.map((m) => (
          <li key={m.name}>
            <h4>{m.name}</h4>
            <p>{m.detail}</p>
          </li>
        ))}
      </ul>

      <div className={styles.charts}>
        <Bars
          title="Unaided task success"
          rows={tasks.map((t) => ({ label: t.task, value: `${t.success} of ${t.total}`, share: t.success / t.total }))}
        />
        {timed.length > 0 && (
          <Bars
            title="Median time on task"
            rows={timed.map((t) => ({ label: t.task, value: `${t.seconds} s`, share: t.seconds / slowest }))}
          />
        )}
      </div>
      <div className="visually-hidden">
        <table>
          <caption>Usability results by task</caption>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">Unaided success</th>
              <th scope="col">Median time</th>
              {rated && <th scope="col">Ease rating out of 7</th>}
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.task}>
                <th scope="row">{t.task}</th>
                <td>{`${t.success} of ${t.total}`}</td>
                <td>{t.medianSeconds === undefined ? 'Not timed' : `${t.medianSeconds} seconds`}</td>
                {rated && <td>{t.seq ?? 'Not rated'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sus && (
        <div className={styles.row}>
          <p className={styles.rowLabel}>
            <span>System Usability Scale ({sus.n} participants)</span>
            <strong>{sus.score} out of 100</strong>
          </p>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.bar} style={{ width: `${sus.score}%` }} />
            <span className={styles.benchmark} style={{ left: `${SUS_AVERAGE}%` }} />
          </div>
          <p className={styles.meta}>The marker shows {SUS_AVERAGE}, a commonly cited average.</p>
        </div>
      )}

      <ol className={styles.insights}>
        {block.findings.map((f) => (
          <li key={f.found}>
            <p className={styles.insightLabel}>Found</p>
            <p className={styles.insightText}>{f.found}</p>
            <span className={styles.insightArrow} aria-hidden="true">↓</span>
            <p className={styles.insightLabel}>So I changed</p>
            <p className={styles.implication}>{f.changed}</p>
            {f.image && <Picture image={f.image} sizes="(min-width: 64rem) 20rem, 80vw" />}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
