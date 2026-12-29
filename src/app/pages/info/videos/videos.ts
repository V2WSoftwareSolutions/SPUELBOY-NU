import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { findItem, itemPath } from '../../../core/data/catalog.data';
import { VIDEOS } from '../../../core/data/info.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';
import { VideoPlayer } from '../../../shared/video-player/video-player';

/** Info › Product & video: the manufacturer's how-to videos, each linked to its product. */
@Component({
  selector: 'app-videos',
  imports: [RouterLink, PageHero, VideoPlayer, CtaBand],
  templateUrl: './videos.html',
  styleUrl: '../info.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideosPage {
  protected readonly videos = VIDEOS.map((video) => {
    const item = video.product ? findItem(video.product) : undefined;
    return { ...video, productName: item?.name ?? null, productPath: item ? itemPath(item) : null };
  });
}
