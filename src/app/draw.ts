import { Component, effect, ElementRef, OnDestroy, OnInit, viewChild, viewChildren } from "@angular/core";

@Component({
    selector: 'app-draw',
    template: `
        <canvas #canvasRef></canvas>
        <canvas #canvasRef></canvas>
    `
})
export class Draw  {
   // protected readonly canvasEl = viewChild<ElementRef<HTMLCanvasElement>>('canvasRef')
    protected readonly canvasEl = viewChildren<ElementRef<HTMLCanvasElement>>('canvasRef')

    constructor() {
        effect(() => {
            const els = this.canvasEl()
            for (let el of els) {
                const context = el.nativeElement.getContext('2d')
                if (context) {
                    context.fillStyle = 'red'
                    context.fillRect(0, 0, 100, 100)
                }
            }
        })
    }
}