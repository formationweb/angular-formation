import { Component, effect, ElementRef, viewChild, signal, computed, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, fromEvent, map } from 'rxjs';

@Component({
  selector: 'app-mouse',
  template: `
    <div #zone style="height: 300px; border: 1px solid">Bougez la souris ici</div>
    <p>X : {{ position().x }} / Y : {{ position().y }}</p>
    @if (hot()) {
        <p>Zone</p>
    }
  `,
})
export class Mouse {
    protected readonly position = signal({ x: 0, y: 0 })
    protected readonly zone = viewChild<ElementRef<HTMLDivElement>>('zone')
    protected readonly hot = computed(() => this.position().x > 200 && this.position().y > 100)
    private destroyRef = inject(DestroyRef)

    constructor() {
        effect(() => {
            const zone = this.zone()?.nativeElement
            if (!zone) return
            fromEvent<MouseEvent>(zone, 'mousemove')
                .pipe(
                    takeUntilDestroyed(this.destroyRef),
                    filter(event => event.offsetX > 100),
                    map(event => {
                        return {
                            x: event.offsetX,
                            y: event.offsetY
                        }
                    })
                )
                .subscribe((position) => {
                    this.position.set(position)
                })
        })
    }
}
