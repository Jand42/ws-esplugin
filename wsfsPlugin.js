import { execFile } from 'child_process'
import path from 'path'

export function wsfsPlugin(config) {
  return {
    name: 'wsfsPlugin',
    setup(build) {
      build.onResolve({ filter: /\.fs$/ }, async (args) => {
        console.log('called onResolve')
        const flags = config?.flags || [];

        const fullPath = path.join(args.resolveDir, args.path)

        const outputPath = path.join(
          path.dirname(fullPath),
          path.basename(fullPath, path.extname(fullPath)) + '.js'
        )

        const command = 'dotnet';
        const argsList = ['ws', 'compile', fullPath, ...flags];

        return new Promise((resolve, reject) => {
          console.log('running: ' + command + ' '+ argsList.join(' '))
          execFile(command, argsList, { }, (error, stdout, stderr) => {
            if (error) {
              reject(new Error(`dotnet ws failed: ${stderr}`));
              return;
            }

            resolve({
              path: outputPath
            });
          });
        });
      });
    }
  }
}