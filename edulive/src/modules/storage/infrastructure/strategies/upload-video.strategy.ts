import { Injectable } from '@nestjs/common'
import * as ffmpeg from 'fluent-ffmpeg'
import ReadableStreamClone from 'readable-stream-clone'
import { BadRequestException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { Readable } from 'stream'
import { IUploadStrategy } from '../../domain/adapters/upload-strategy.interface'
import { WriteFileConfig } from '../../domain/config/write-file-config.abstract'
import { File } from '../../domain/models/file.model'

const hlsOptions = [
  '-hls_time 10',
  '-hls_list_size 0',
  '-hls_flags delete_segments+append_list',
  '-f hls',
  '-vf scale=1028:530',
]

// const dashOptions = [
//   '-f dash',
//   '-map 0:v',
//   '-b:v:0 500k',
//   '-s:v:0 640x360',
//   '-map 0:v',
//   '-b:v:1 1000k',
//   '-s:v:1 1280x720',
//   '-map 0:v',
//   '-b:v:2 3000k',
//   '-s:v:2 1920x1080',
//   '-map 0:a?',
//   '-c:a aac',
//   '-b:a 128k',
//   '-use_template 1',
//   '-use_timeline 1',
//   '-seg_duration 4',
//   '-frag_duration 1',
//   '-init_seg_name init-$RepresentationID$.m4s',
//   '-media_seg_name chunk-$RepresentationID$-$Number%05d$.m4s',
//   '-single_file 1',
// ]

const dashOptions = [
  '-f dash',
  '-map 0:v',
  '-b:v:0 100k',
  '-s:v:0 256x144',
  '-map 0:v',
  '-b:v:1 250k',
  '-s:v:1 426x240',
  '-map 0:v',
  '-b:v:2 400k',
  '-s:v:2 640x360',
  '-map 0:v',
  '-b:v:3 1500k',
  '-s:v:3 1280x720',
  '-map 0:v',
  '-b:v:4 3000k',
  '-s:v:4 1920x1080',
  '-map 0:a?',
  '-c:a aac',
  '-b:a 128k',
  '-use_template 1',
  '-use_timeline 1',
  '-seg_duration 4',
  '-frag_duration 1',
  '-init_seg_name init-$RepresentationID$.m4s',
  '-media_seg_name chunk-$RepresentationID$-$Number%05d$.m4s',
  '-single_file 1',
]

@Injectable()
export class UploadVideoStrategy
  extends WriteFileConfig
  implements IUploadStrategy
{
  private formatConfig = [
    { type: 'hls', options: hlsOptions, extension: 'm3u8' },
    { type: 'dash', options: dashOptions, extension: 'mpd' },
  ] as const
  constructor(envConfigService: EnvConfigService) {
    super(envConfigService)
  }
  async upload(file: File) {
    if (!file.readStream && !file.createReadStream) {
      throw new BadRequestException()
    }
    const stream = file.readStream || file.createReadStream?.()
    if (!stream) {
      throw new BadRequestException()
    }
    this.ensureDirectoryExists(this.uploadPath)

    const filename = this.generateFileName()
    const path = `${this.uploadPath}/${filename}`
    const promises = this.formatConfig.map(config =>
      this.saveStream(
        new ReadableStreamClone(stream),
        path,
        config.extension,
        config.options,
      ),
    )
    await Promise.all(promises)

    return this.formatConfig.map(config => `${filename}.${config.extension}`)
  }

  private saveStream(
    stream: Readable,
    outputPath: string,
    extension: string,
    options: string[],
  ) {
    return new Promise((resolve, reject) =>
      ffmpeg(stream)
        .outputOptions(options)
        .output(`${outputPath}.${extension}`)
        .on('end', () => resolve(true))
        .on('error', reject)
        .run(),
    )
  }
}
