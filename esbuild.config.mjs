import esbuild from 'esbuild'
import { wsfsPlugin } from './wsfsPlugin.js';

esbuild.build({
  entryPoints: ['src/index.js'],
  bundle: true,
  outfile: 'dist/bundle.js',
  plugins: [wsfsPlugin()],
});