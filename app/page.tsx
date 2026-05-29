"use client";
import { teams } from "../data/teams";

import { players } from "../data/players";

import { useState } from "react";

import { analyses } from "../data/analyses";

import {
  TrendingUp,
  Activity,
  Shield,
  Timer,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [selectedTeamId, setSelectedTeamId] = useState("knicks");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const team =
  teams.find((t) => t.id === selectedTeamId) || teams[0];
  const chartData = team.momentum.map((value, index) => ({
    game: `G${index + 1}`,
    rating: value,
  }));

  const rankedPlayers = [...players]
    .map((player) => ({
      ...player,
      pvi:
        player.points +
        player.assists * 1.5 +
        player.rebounds * 1.2 +
        player.steals * 2 +
        player.blocks * 2 -
        player.turnovers * 1.5,
    }))
    .sort((a, b) => b.pvi - a.pvi);

    const handleAnalyze = () => {
    const analysis =
      analyses[selectedTeamId as keyof typeof analyses];

    if (
      question.toLowerCase().includes("risk")
    ) {
      setAnswer(analysis.risks);
    } else {
      setAnswer(analysis.winning);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              Sports Terminal
            </h1>

            <p className="text-zinc-400 mt-1">
              Bloomberg-style sports intelligence dashboard
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-zinc-500">
              NBA MARKET OVERVIEW
            </p>

            <p className="text-green-400 font-semibold">
              LIVE
            </p>
          </div>

          <div className="flex justify-between items-center">
  <h2 className="text-lg font-semibold">
    Team Intelligence
  </h2>

  <select
    value={selectedTeamId}
    onChange={(e) => setSelectedTeamId(e.target.value)}
    className="bg-zinc-900 border border-zinc-700 rounded px-3 py-2"
  >
    {teams.map((team) => (
      <option key={team.id} value={team.id}>
        {team.name}
      </option>
    ))}
  </select>
</div>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-zinc-400 text-sm">
                Offensive Rating
              </p>

              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>

            <h2 className="text-3xl font-bold mt-4">
              {team.offensiveRating}
            </h2>

            <p className="text-green-400 text-sm mt-2">
              +3.2% last 5 games
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-zinc-400 text-sm">
                Defensive Rating
              </p>

              <Shield className="w-4 h-4 text-blue-400" />
            </div>

            <h2 className="text-3xl font-bold mt-4">
              {team.defensiveRating}
            </h2>

            <p className="text-blue-400 text-sm mt-2">
              Top 5 in league
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-zinc-400 text-sm">
                Net Rating
              </p>

              <Activity className="w-4 h-4 text-yellow-400" />
            </div>

            <h2 className="text-3xl font-bold mt-4">
              {team.netRating}
            </h2>

            <p className="text-yellow-400 text-sm mt-2">
              Elite momentum
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-zinc-400 text-sm">
                Pace
              </p>

              <Timer className="w-4 h-4 text-red-400" />
            </div>

            <h2 className="text-3xl font-bold mt-4">
              {team.pace}
            </h2>

            <p className="text-red-400 text-sm mt-2">
              Above league average
            </p>
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Chart Area */}
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 h-[400px]">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                Performance Momentum
              </h2>

              <p className="text-sm text-zinc-500">
                Last 10 Games
              </p>
            </div>

            <div className="h-[320px] mt-6">
          <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis
                  dataKey="game"
                  stroke="#71717a"
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">

  <div className="flex items-center justify-between mb-4">
    <h2 className="font-semibold">
      Player Market Movers
    </h2>

    <p className="text-sm text-zinc-500">
      Last 7 Days
    </p>
  </div>

  {/* AI Analyst */}
<div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">

  <div className="flex items-center justify-between mb-4">
    <h2 className="font-semibold">
      Ask The Analyst
    </h2>

    <p className="text-green-400 text-sm">
      ACTIVE
    </p>
  </div>

  <div className="space-y-4">

    <input
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
      placeholder="Why are the Knicks winning?"
      className="w-full bg-black border border-zinc-700 rounded p-2"
    />

    <button
      onClick={handleAnalyze}
      className="bg-green-600 px-4 py-2 rounded"
    >
      Analyze
    </button>

    <div className="text-sm text-zinc-300 leading-relaxed">
      {answer}
    </div>

  </div>

</div>

  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead className="text-zinc-500 border-b border-zinc-800">
        <tr>
          <th className="text-left py-3">Player</th>
          <th className="text-left py-3">Team</th>
          <th className="text-left py-3">PPG</th>
          <th className="text-left py-3">APG</th>
          <th className="text-left py-3">Efficiency</th>
          <th className="text-left py-3">Trend</th>
          <th className="text-left py-3">PVI</th>
        </tr>
      </thead>

      <tbody>
        {rankedPlayers.map((player) => (
          <tr
            key={player.name}
            className="border-b border-zinc-800"
          >
            <td className="py-4 font-medium">
              {player.name}
            </td>

            <td className="py-4 text-zinc-400">
              {player.team}
            </td>

            <td className="py-4">
              {player.points}
            </td>

            <td className="py-4">
              {player.assists}
            </td>

            <td className="py-4">
              {player.efficiency}
            </td>

            <td
              className={`py-4 font-semibold ${
                player.trend.startsWith("+")
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {player.trend}
            </td>

            <td className="py-4 font-semibold">
              {player.pvi.toFixed(1)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

</div>

          {/* AI Brief */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 h-[400px]">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                AI Desk Brief
              </h2>

              <p className="text-green-400 text-sm">
                ACTIVE
              </p>
            </div>

            <div className="mt-6 space-y-4 text-sm text-zinc-300 leading-relaxed">
              <p>
                The Knicks are outperforming league expectations due to
                elite defensive efficiency and improved perimeter shooting.
              </p>

              <p>
                Key upside drivers include transition scoring and reduced
                turnover volatility over the last five-game sample.
              </p>

              <p>
                Primary risk factor remains rebounding against larger
                frontcourt lineups.
              </p>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}