export interface AdData {
    ad_archive_id: string;
    page_id: string;
    page_name: string;
    is_active: boolean;
    start_date_formatted: string;
    end_date_formatted?: string | null;
    publisher_platform: string[];
    snapshot: {
        cards: Array<{
            title: string;
            body: string;
            cta_text: string;
            link_url: string;
            image_url?: string;
            video_preview_image_url?: string;
        }>;
        page_profile_uri: string;
        images?: Array<{ original_image_url: string }>;
        videos?: Array<{ video_preview_image_url: string }>;
        body?: { original_text?: string };
        cta_text?: string;
        link_url?: string;
    };
    ad_library_url: string;
    collation_count: number;
}

export interface AdWithScore extends AdData {
    daysRunning: number;
}
