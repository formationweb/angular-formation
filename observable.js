import { bufferTime, filter, interval, map, Observable, of } from 'rxjs';

// function fromClick() {
//   return new Observable((subscriber) => {
//     console.log('go');
//     setTimeout(() => {
//       subscriber.next('A');
//     }, 100);
//     setTimeout(() => {
//       subscriber.next('B');
//     }, 200);
//     setTimeout(() => {
//       subscriber.next('C');
//     }, 300);
//     setTimeout(() => {
//       subscriber.next('D');
//       subscriber.complete();
//     }, 3000);
//   });
// }

// fromClick()
//   .pipe(
//     bufferTime(500),
//     map((ev) => ev.length),
//     filter((ev) => ev == 3),
//   )
//   .subscribe((val) => {
//     console.log(val);
//   });


const subscription = interval(1000).subscribe({
  next: (nb) => {
    console.log(nb)
  },
  error: (err) => {
    console.log(err)
  }
})

subscription.unsubscribe()