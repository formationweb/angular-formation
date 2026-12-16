import { AbstractControl, FormGroup } from "@angular/forms";

export function passwordMatchValidator(group: AbstractControl<FormGroup>): { passwordMatch: boolean } | null {
    const passwordValue = group.get<string>('password')?.value
    const confirmValue = group.get<string>('confirmPassword')?.value
    return passwordValue == confirmValue ? null : { passwordMatch: true }
}