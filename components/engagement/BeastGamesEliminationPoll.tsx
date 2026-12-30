'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/hooks/use-auth';

interface ContestantPick {
  name: string;
  nation: string;
  status: string;
  baseVotes: number;
}

const CONTESTANTS: ContestantPick[] = [
  { name: 'Agustina Pérez Noble', nation: 'Uruguay', status: 'Golden Games Car Football winner', baseVotes: 14 },
  { name: 'Aminah Musa', nation: 'Palestine', status: 'Top-trending fan favorite entering Ep. 6', baseVotes: 9 },
  { name: 'Andreas Tongia', nation: 'Papua New Guinea', status: 'Eligible only for the $5M grand prize', baseVotes: 24 },
  { name: 'Asaf Goren', nation: 'Israel', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 19 },
  { name: 'Barab', nation: 'Marshall Islands', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 22 },
  { name: 'Catherine Hsu', nation: 'Chinese Taipei', status: 'Never sent to Elimination City', baseVotes: 11 },
  { name: 'Daniel Ahola', nation: 'Finland', status: 'Golden Games Lava Race winner ($50K)', baseVotes: 16 },
  { name: 'Edelate Buka', nation: 'Cameroon', status: 'Elimination City comeback survivor', baseVotes: 27 },
  { name: 'Enikő', nation: 'Hungary', status: 'Elimination City comeback survivor', baseVotes: 25 },
  { name: 'Enoch', nation: 'Uganda', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 21 },
  { name: 'Franko', nation: 'Slovenia', status: 'Golden Games Curling winner ($125K Lambo)', baseVotes: 18 },
  { name: 'George Katamadze', nation: 'Georgia', status: 'Doubling cash prize (up to $1M) + Lambo', baseVotes: 38 },
  { name: 'Henna', nation: 'Syria', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 20 },
  { name: 'Jafaniah Staples', nation: 'Myanmar', status: 'Golden Games Lava Race winner ($250K)', baseVotes: 31 },
  { name: 'Kemel Meken', nation: 'Kyrgyzstan', status: 'Golden Games Curling winner ($50K Slingshot)', baseVotes: 17 },
  { name: 'Mussa', nation: 'United Arab Emirates', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 23 },
  { name: 'Natayoh', nation: 'Timor-Leste', status: 'Golden Games Lava Race winner ($100K)', baseVotes: 26 },
  { name: 'Rick Petersen', nation: 'Australia', status: 'Never sent to Elimination City', baseVotes: 8 },
  { name: 'Sonia Tucker', nation: 'Sierra Leone', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 15 },
  { name: 'Susana Abundiz', nation: 'Mexico', status: 'Survived Ep. 5 Cube Challenge', baseVotes: 12 },
  { name: 'Taji', nation: 'Cook Islands', status: 'Golden Games Curling winner ($50K motorcycle)', baseVotes: 16 },
  { name: 'Taú', nation: 'Tonga', status: 'Golden Games Curling winner ($50K Slingshot)', baseVotes: 18 },
];

const STORAGE_KEY = 'ow_bg_s3_ep6_7_elimination_pick';

export default function BeastGamesEliminationPoll() {
  const { isAuth, signIn } = useAuth();
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [stake, setStake] = useState<number>(100);
  const [lockedIn, setLockedIn] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name) {
          setSelectedName(parsed.name);
          setStake(parsed.stake ?? 100);
          setLockedIn(true);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const totalVotes =
    CONTESTANTS.reduce((sum, c) => sum + c.baseVotes, 0) + (lockedIn && selectedName ? 1 : 0);

  function handleSelect(name: string) {
    if (!isAuth) {
      signIn();
      return;
    }
    setSelectedName(name);
    setLockedIn(false);
  }

  function handleLockPick() {
    if (!isAuth) {
      signIn();
      return;
    }
    if (!selectedName) return;
    setLockedIn(true);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ name: selectedName, stake, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <section className="my-10 not-prose rounded-2xl border border-amber-300 bg-gradient-to-b from-amber-50/70 to-white p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <span className="inline-block rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white mb-1.5">
            Interactive Fan Prediction Market
          </span>
          <h3 className="text-xl font-bold text-gray-900">
            Who Is Going Home Next Week? (Top 22 Elimination Pick)
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Signed-in Objective Wire readers can pick which contestant gets eliminated next and lock in their prediction stake ahead of the upcoming episodes.
          </p>
        </div>

        {!isAuth ? (
          <button
            type="button"
            onClick={() => signIn()}
            className="shrink-0 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 transition cursor-pointer"
          >
            Sign in to Place Bet
          </button>
        ) : (
          <div className="shrink-0 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
            Signed in • Ready to Predict
          </div>
        )}
      </div>

      {isAuth && selectedName && (
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-200 bg-white p-3.5 shadow-xs">
          <div className="text-sm text-gray-800">
            Your Pick: <strong className="text-amber-800">{selectedName}</strong>
            {lockedIn && (
              <span className="ml-2 inline-block rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                Locked ({stake} pts)
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="bg-stake" className="text-xs font-medium text-gray-600">
              Stake:
            </label>
            <select
              id="bg-stake"
              value={stake}
              onChange={(e) => {
                setStake(Number(e.target.value));
                setLockedIn(false);
              }}
              className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold text-gray-800"
            >
              <option value={50}>50 pts</option>
              <option value={100}>100 pts</option>
              <option value={250}>250 pts</option>
              <option value={500}>500 pts (Max)</option>
            </select>
            <button
              type="button"
              onClick={handleLockPick}
              className="rounded-md bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-800 transition cursor-pointer"
            >
              {lockedIn ? 'Update Bet' : 'Lock In Bet'}
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-amber-200 bg-white">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-amber-700 text-white">
              <th className="px-3.5 py-2.5 text-left font-bold">Contestant</th>
              <th className="px-3.5 py-2.5 text-left font-bold">Nation</th>
              <th className="px-3.5 py-2.5 text-left font-bold hidden md:table-cell">Status</th>
              <th className="px-3.5 py-2.5 text-right font-bold">Elimination Odds</th>
              <th className="px-3.5 py-2.5 text-right font-bold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-100">
            {CONTESTANTS.map((c) => {
              const isPicked = selectedName === c.name;
              const votes = c.baseVotes + (lockedIn && isPicked ? 1 : 0);
              const pct = ((votes / totalVotes) * 100).toFixed(1);

              return (
                <tr
                  key={c.name}
                  className={isPicked ? 'bg-amber-50/90' : 'hover:bg-gray-50/70 transition'}
                >
                  <td className="px-3.5 py-2.5 font-semibold text-gray-900">{c.name}</td>
                  <td className="px-3.5 py-2.5 text-gray-700">{c.nation}</td>
                  <td className="px-3.5 py-2.5 text-gray-600 text-xs hidden md:table-cell">{c.status}</td>
                  <td className="px-3.5 py-2.5 text-right font-mono text-xs font-semibold text-amber-900">
                    {pct}%
                  </td>
                  <td className="px-3.5 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSelect(c.name)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                        isPicked
                          ? 'bg-amber-600 text-white'
                          : 'border border-amber-300 bg-white text-amber-800 hover:bg-amber-50'
                      }`}
                    >
                      {!isAuth ? 'Sign in to Bet' : isPicked ? 'Selected' : 'Pick to Exit'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
