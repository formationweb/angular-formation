import { computed, effect, signal } from '@signe/reactive'

const age = signal(15)
const isMinor = computed(() => age() < 18)

console.log(isMinor())

age.set(50)

console.log(isMinor())

effect(() => {
    console.log(age())
})

age.set(18)