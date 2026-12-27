import { Furigana } from "./furigana";
import type { StageProps } from "./japan-stage";
import { WordStage } from "./word-stage";

/** 日本語だけを見せて、英語で言ってもらう。答え合わせからは、聞き取りと同じように音を聞かせる */
export function SpeakStage(props: StageProps) {
  const { question, questionKey, revealed } = props;
  if (!question?.prompt || revealed) return <WordStage {...props} />;
  return (
    <div className="speak-prompt">
      <p key={questionKey} data-sentence={question.sentence}>
        <Furigana text={question.prompt} />
      </p>
    </div>
  );
}
