import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cim10',
  pure: true,
  standalone: true
})
export class Cim10Pipe implements PipeTransform {
  private readonly codes: Record<string, string> = {
    'J44': 'Bronchopneumopathie chronique obstructive',
    'I10': 'Hypertension artérielle essentielle',
    'E11': 'Diabète de type 2',
    'F32': 'Épisode dépressif',
    'K21': 'Reflux gastro-œsophagien',
    'M79': 'Autres atteintes des tissus mous',
    'L89': 'Ulcère de décubitus',
  };

  transform(code: string): string {
    return this.codes[code] ?? code;
  }
}
