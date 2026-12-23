'use client';

export default function TerminalError({ reset }: { reset: () => void }) {
  return (
    <div className="term">
      <main>
        <p className="main">Segmentation fault (core dumped)</p>
        <p><button type="button" className="link" onClick={reset}>reboot</button></p>
      </main>
    </div>
  );
}
