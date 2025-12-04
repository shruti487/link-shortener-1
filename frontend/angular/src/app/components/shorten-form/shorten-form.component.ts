import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LinkService } from '../../services/link.service';

@Component({
  selector: 'app-shorten-form',
  templateUrl: './shorten-form.component.html',
  styleUrls: ['./shorten-form.component.css']
})
export class ShortenFormComponent {
  shortenForm: FormGroup;
  submitted = false;
  shortUrl: string;

  constructor(private formBuilder: FormBuilder, private linkService: LinkService) {
    this.shortenForm = this.formBuilder.group({
      url: ['', [Validators.required, Validators.pattern('https?://.+')]],
      customAlias: ['']
    });
  }

  get f() {
    return this.shortenForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.shortenForm.invalid) {
      return;
    }

    const { url, customAlias } = this.shortenForm.value;
    this.linkService.shortenLink(url, customAlias).subscribe(response => {
      this.shortUrl = response.shortUrl;
    });
  }
}