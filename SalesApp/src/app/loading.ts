import { Service, signal } from '@angular/core';

@Service()
export class Loading {
    loading=signal(false);

    show(){
        this.loading.set(true);
    }

    hide(){
        this.loading.set(false);
    }
}
