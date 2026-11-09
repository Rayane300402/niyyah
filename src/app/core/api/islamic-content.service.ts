import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { API_CONFIG } from './api.config';
import { IslamicContent } from './models/islamic-content.model';
import { HadithSearchResponse, DuaSearchResponse } from './models/umah-api.model';


@Injectable({
    providedIn: 'root'
})
export class IslamicContentService {
    constructor(private http: HttpClient) { }

    searchHadiths(query: string): Observable<IslamicContent[]> {
        const params = new HttpParams()
            .set('q', query);

        return this.http
            .get<HadithSearchResponse>(
                `${API_CONFIG.ummahBaseUrl}/hadith/search`,
                { params }
            )
            .pipe(
                map(response =>
                    response.data.hadiths
                    .filter(hadith => hadith.grade == 'Sahih')
                    .map(hadith => ({
                        type: 'hadith' as const,
                        arabic: hadith.arabic,
                        english: hadith.english,
                        reference:
                            `${hadith.collection_name} • Hadith ${hadith.hadithnumber}`
                    }))
                )
            );
    }

    searchDuas(query: string): Observable<IslamicContent[]> {
        const params = new HttpParams()
            .set('q', query);

        return this.http
            .get<DuaSearchResponse>(
                `${API_CONFIG.ummahBaseUrl}/duas/search`,
                { params }
            )
            .pipe(
                map(response =>
                    response.data.results.map(dua => ({
                        type: 'dua' as const,
                        arabic: dua.arabic,
                        english: dua.translation,
                        transliteration: dua.transliteration,
                        reference: dua.reference
                    }))
                )
            );
    }
}