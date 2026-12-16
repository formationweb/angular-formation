import { AbstractControl } from "@angular/forms";

export function groupValidator(group: AbstractControl): { test: boolean } | null {
    const email = group.get('email')
    return email?.value.endsWith('gmail.com') ? { test: true } : null
} 