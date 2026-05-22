import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import os from 'os';

const execAsync = promisify(exec);
const AUDD_TOKEN = 'c8018777533c1284072ca180687f62c8';

export async function POST(request: NextRequest) {
  const tmpFile = path.join(os.tmpdir(), 'quemind_' + Date.now() + '.mp3');
  
  try {
    const { youtubeUrl, startTime = 0 } = await request.json();

    if (!youtubeUrl) {
      return NextResponse.json({ error: 'youtubeUrl required' }, { status: 400 });
    }

    const end = startTime + 30;
    const cmd = '/opt/homebrew/bin/yt-dlp --ffmpeg-location /opt/homebrew/bin/ffmpeg -x --audio-format mp3 --audio-quality 0 --download-sections "*' + startTime + '-' + end + '" -o "' + tmpFile + '" "' + youtubeUrl + '"';
    
    await execAsync(cmd, { timeout: 60000, env: { ...process.env, PATH: '/opt/homebrew/bin:' + process.env.PATH } });

    const audioBuffer = fs.readFileSync(tmpFile);
    const formData = new FormData();
    const blob = new Blob([audioBuffer], { type: 'audio/mpeg' });
    formData.append('file', blob, 'sample.mp3');
    formData.append('api_token', AUDD_TOKEN);
    formData.append('return', 'spotify,deezer');

    const response = await fetch('https://api.audd.io/', {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    return NextResponse.json(result);

  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}
