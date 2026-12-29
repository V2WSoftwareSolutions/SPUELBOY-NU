import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/**
 * A YouTube video that loads nothing from YouTube until it is played: the
 * poster is the video's thumbnail and a play button. Pressing it swaps in the
 * privacy-enhanced (youtube-nocookie) player, already playing.
 */
@Component({
  selector: 'app-video-player',
  templateUrl: './video-player.html',
  styleUrl: './video-player.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoPlayer {
  private readonly sanitizer = inject(DomSanitizer);

  readonly videoId = input.required<string>();
  readonly title = input.required<string>();

  protected readonly playing = signal(false);

  protected readonly poster = computed(() => `https://i.ytimg.com/vi/${this.videoId()}/hqdefault.jpg`);
  protected readonly embed = computed<SafeResourceUrl>(() =>
    // The id comes from our own data file, never from the visitor.
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${encodeURIComponent(this.videoId())}?autoplay=1&rel=0`,
    ),
  );
}
