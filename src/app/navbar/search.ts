import { Component, computed, inject, input, model, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UserService } from "../core/services/user";

@Component({
    selector: 'app-search',
    template: `
        <input type="text" [(ngModel)]="userName">
        @if (userName() != '') {
            <button (click)="search()">Rechercher</button>
        }
        @else {
            <p>Vide</p>
        }
        <ul>
            @for (name of namesFiltered() ; track name) {
                <li [class]="{ red: $odd, green: $even }" class="bold">
                    {{ $index }} - {{ name }}
                </li>
            }
            @empty {
                <p>Vide</p>
            }
        </ul>
        <div [style]="{ color: 'green', fontWeight: 'bold' }">

        </div>
    `,
    imports: [FormsModule],
    styles: `
        .red {
            color: red;
        }
        .green {
            color: green;
        }
        .bold {
            font-weight: bold;
        }
    `
})
export class Search {
    private userService = inject(UserService)

    //readonly userName = input.required<string>() // valeur en entrée, lecture seule
    readonly userName = model.required<string>() // valeur en entrée, lecture/écriture
    readonly onSearch = output<string>()
    protected readonly names = signal(['ana', 'ben', 'jim'])
    protected readonly namesFiltered = computed(() => {
        return this.names().filter(name => name.includes(this.userName()))
    })

    search() {
        this.onSearch.emit(this.userName())
        this.userService.setNameSearch(this.userName())
    }
}