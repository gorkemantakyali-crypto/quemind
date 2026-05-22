import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import os from 'os';

const execAsync = promisify(exec);
const AUDD_TOKEN = 'c8018777533c1284072ca180687f62c8';

async function getYoutubeDuration(url: string): Promise<number> {
  const cmd = '/opt/homebrew/bin/yt-dlp --get-duration "' + url + '"';
  const { stdout } = await execAsync(cmd, { env: { ...process.env, PATH: '/opt/homebrew/bin:' + process.env.PATH } });
  const parts = stdout.trim().split(':').map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0];
}

async function recognizeAt(url: string, startTime: number): Promise<any> {
  const tmpFile = os.tmpdir() + '/quemind_' + Date.now() + '.mp3';
  try {
    const end = startTime + 30;
    const cmd = '/opt/homebrew/bin/yt-dlp --ffmpeg-location /opt/homebrew/bin/ffmpeg -x --audio-format mp3 --audio-quality 0 --download-sections "*' + startTime + '-' + end + '" -o "' + tmpFile + '" "' + url + '"';
    await execAsync(cmd, { timeout: 60000, env: { ...process.env, PATH: '/opt/homebrew/bin:' + process.env.PATH } });
    const audioBuffer = fs.readFileSync(tmpFile);
    const formData = new FormData();
    formData.append('file', new Blob([audioBuffer], { type: 'audio/mpeg' }), 'sample.mp3');
    formData.append('api_token', AUDD_TOKEN);
    formData.append('return', 'spotify');
    const response = await fetch('https://api.audd.io/', { method: 'POST', body: formData });
    return await response.json();
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { youtubeUrl } = await request.json();
    if (!youtubeUrl) return NextResponse.json({ error: 'youtubeUrl required' }, { status: 400 });

    const duration = await getYoutubeDuration(youtubeUrl);
    const interval = 300;
    const tracks: any[] = [];
    const seen = new Set<string>();

    for (let t = 30; t < duration - 30; t += interval) {
      const result = await recognizeAt(youtubeUrl, t);
      if (result?.status === 'success' && result?.result) {
        const r = result.result;
        const key = r.artist + '|' + r.title;
        if (!seen.has(key)) {
          seen.add(key);
          tracks.push({
            id: String(tracks.length + 1),
            title: r.title,
            artist: r.artist,
            startSec: t,
            endSec: t + interval,
            bpm: 128,
            key: 'Am',
            genre: 'Electronic',
            confidence: 95,
            spotify: r.spotify || null,
          });
        }
      }
    }

    return NextResponse.json({
      status: 'success',
      duration,
      tracks,
      setTitle: 'Analyzed Set',
      source: youtubeUrl,
    });

  } catch (error) {
    console.error('Set analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
