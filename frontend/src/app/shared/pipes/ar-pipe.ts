import { Pipe, PipeTransform } from '@angular/core';
/** 4550 → « 4 550 Ar » */
@Pipe({
  name: 'ar',
})
export class ArPipe implements PipeTransform {
  transform(valeur: number | string | null | undefined): string {
    if (valeur === null || valeur === undefined || valeur === '' || Number.isNaN(Number(valeur))) return '—';
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Number(valeur)) + ' Ar';
  }
}
