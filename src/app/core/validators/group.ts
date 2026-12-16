import { AbstractControl, FormGroup } from "@angular/forms";

export function groupValidator(group: AbstractControl<FormGroup>): { test: boolean } | null {
    const email = group.get<string>('email')
    return email?.value.endsWith('hotmail.com') ? { test: true } : null
} 