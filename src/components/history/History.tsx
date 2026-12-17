import React from 'react';
import { History as HistoryInterface } from './interface';
import { Ps1 } from '../Ps1';

const GameLaunchNotice: React.FC<{ onLaunch: () => void }> = ({ onLaunch }) => {
  React.useEffect(() => { onLaunch(); }, [onLaunch]);
  return null;
};

export const History: React.FC<{ history: Array<HistoryInterface>; onLaunchGame?: () => void }> = ({
  history,
  onLaunchGame,
}) => {
  return (
    <>
      {history.map((entry: HistoryInterface, index: number) => (
        <div key={entry.command + index}>
          <div className="flex flex-row flex-wrap space-x-2 break-words w-full">
            <div className="flex-shrink-0">
              <Ps1 />
            </div>
            <div className="flex-grow">{entry.command}</div>
          </div>

          <p
            className="whitespace-pre-wrap mb-2 break-words text-xs sm:text-sm w-full overflow-x-auto"
            style={{ lineHeight: 'normal' }}
            dangerouslySetInnerHTML={{ __html: entry.output }}
          />
          {onLaunchGame && entry.output.includes('data-launch-game') && (
            <GameLaunchNotice onLaunch={onLaunchGame} />
          )}
        </div>
      ))}
    </>
  );
};

export default History;
