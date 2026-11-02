import type { Chunks } from '@/types/chunks'
import AudioTriggerControls from './audio-trigger-controls'
import ChunkExamples from './chunk-examples'
import ChunkMeaning from './chunk-meaning'

interface ChunkInformationProps {
  chunk: Chunks
}

export default function ChunkInformation({ chunk }: ChunkInformationProps) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border bg-white p-4 shadow-md backdrop-blur-sm md:p-6 dark:border-[#362c5e]/80 dark:bg-[#1a1530]">
      <div className="flex w-fit items-center gap-3 rounded-full bg-[#f7f1ff] px-3 py-1 font-semibold text-[#6e49b1] tracking-[0.44px] dark:border dark:border-[#312852] dark:bg-[#130f24] dark:text-[#c4b5fd]">
        <p className="font-bold text-xl">{chunk.language.code}</p>

        <p className="text-[11px]">
          {chunk.language.name} • {chunk.language.accent.name}
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-semibold text-3xl text-[#1c192a] tracking-[-1px] md:text-4xl lg:text-5xl dark:text-[#f5f0ff]">
            {chunk.expression}
          </h1>

          <div className="flex items-center gap-2">
            <p className="text-[#6b6684] text-xs tracking-[0.4px] dark:text-[#b8aed6]">
              {chunk.associativePhoneticMethod}
            </p>

            <div className="w-fit rounded-sm bg-[#ece5fd] px-2 py-0.5 dark:border dark:border-[#3d316a] dark:bg-[#2a224a]">
              <p className="font-semibold text-[#4800d6] text-[11px] leading-3.5 tracking-[0.44px] dark:text-[#c4b5fd]">
                {chunk.isSeparable ? 'Separável' : 'Inseparável'}
              </p>
            </div>
          </div>
        </div>

        <AudioTriggerControls
          audioUrl={chunk.audioUrl ?? undefined}
          languageFocus={chunk.language.accent.name}
          textToSpeak={chunk.expression}
        />
      </div>

      <ChunkMeaning meaning={chunk.meaning} usageContext={chunk.usageContext} />

      <ChunkExamples
        contextExamples={chunk.contextExamples}
        exampleSentence={chunk.exampleSentence}
      />
    </div>
  )
}
