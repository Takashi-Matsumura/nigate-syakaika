import { SYMBOL_SHAPES } from "../data/symbol-shapes";
import { Burst, type StageProps } from "./japan-stage";

/** 100×100 の中にかいた地図記号。色は currentColor */
export function MapSymbol({ id }: { id: number }) {
  const { line, width = 7, thin, solid } = SYMBOL_SHAPES[id];
  return (
    <g fill="none" stroke="currentColor" strokeWidth={width} strokeLinejoin="round">
      {line && <path d={line} />}
      {thin && <path d={thin} strokeWidth={5} />}
      {solid && <path d={solid} fill="currentColor" stroke="none" />}
    </g>
  );
}

const COLUMNS = 9;
const CELL = 100;

/** 地図記号の問題。「私の記号」では、見つけたものが表にならぶ */
export function SymbolStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const colorOf = (group: string) => lesson.groups.find((g) => g.id === group)!.color;

  if (!question) {
    const rows = Math.ceil(lesson.questions.length / COLUMNS);
    return (
      <svg
        className="stage-svg"
        viewBox={`0 0 ${COLUMNS * CELL} ${rows * CELL}`}
        role="img"
        aria-label={`地図記号の表。${collected.length}この記号が見えている`}
      >
        {lesson.questions.map((q, i) => {
          const done = collected.includes(q.id);
          return (
            <g
              key={q.id}
              transform={`translate(${(i % COLUMNS) * CELL} ${Math.floor(i / COLUMNS) * CELL})`}
              style={{ color: colorOf(q.group) }}
            >
              <title>{done ? q.name : "まだ見つけていないよ"}</title>
              <rect className="symbol-cell" data-done={done} x={5} y={5} width={90} height={90} rx={18} />
              {done && (
                <g transform="translate(22 22) scale(.56)">
                  <MapSymbol id={q.id} />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      className="stage-svg question-card"
      data-revealed={revealed}
      viewBox="-20 -20 240 240"
      role="img"
      aria-label={revealed ? `${question.name}の地図記号` : "ある地図記号"}
    >
      <g key={questionKey} className="silhouette-in" style={{ color: celebrate ? colorOf(question.group) : undefined }}>
        <rect className="symbol-cell" data-done="true" x={0} y={0} width={200} height={200} rx={36} />
        <g transform="translate(40 40) scale(1.2)">
          <MapSymbol id={question.id} />
        </g>
        {celebrate > 0 && (
          <g transform="translate(100 100) scale(.3)">
            <Burst x={0} y={0} power={celebrate} />
          </g>
        )}
      </g>
    </svg>
  );
}
