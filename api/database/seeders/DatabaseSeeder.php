<?php

namespace Database\Seeders;

use App\Models\Faq;
use App\Models\Initiative;
use App\Models\Program;
use App\Models\Setting;
use Illuminate\Database\Seeder;

/**
 * Fills an empty database with the content the website launched with.
 * Safe to run again: it only adds what is missing and never overwrites
 * changes made in the admin.   →  php artisan db:seed
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $programs = [
            [
                'slug' => 'open-study', 'title' => 'Open Study Space', 'category' => 'Study', 'color' => 'blue', 'icon' => 'online-learning',
                'summary' => 'Drop in, find a desk and get focused work done in a quiet, friendly room. Free for everyone.',
                'schedule' => 'Every day during opening hours', 'audience' => 'Everyone',
            ],
            [
                'slug' => 'study-groups', 'title' => 'Study Groups', 'category' => 'Study', 'color' => 'lime', 'icon' => 'community',
                'summary' => 'Architecture, computer science, medicine and more. Bring your group or find people from your field to revise with.',
                'schedule' => 'Whenever you like', 'audience' => 'Students from every faculty',
            ],
            [
                'slug' => 'peer-mentoring', 'title' => 'Peer-to-peer Mentoring', 'category' => 'Mentoring', 'color' => 'orange', 'icon' => 'team',
                'summary' => 'Register to mentor others in a subject you are strong in, or get matched with a mentor for one you find hard.',
                'schedule' => 'Sign-ups opening soon', 'audience' => 'Students who want to help or be helped', 'coming_soon' => true,
            ],
            [
                'slug' => 'digital-school', 'title' => 'Digital School Courses', 'category' => 'Courses', 'color' => 'yellow', 'icon' => 'video-lesson',
                'summary' => 'Technology and programming courses for children and teenagers, run by Digital School in the iCan space.',
                'schedule' => 'See Digital School for schedules', 'audience' => 'Kids & teens',
                'website_label' => 'Visit digitalschool.com.mk', 'website_url' => 'https://digitalschool.com.mk',
            ],
        ];
        foreach ($programs as $i => $program) {
            Program::firstOrCreate(['slug' => $program['slug']], $program + ['sort_order' => $i]);
        }

        Initiative::firstOrCreate(['slug' => 'cultural-night'], [
            'title' => 'Intercultural Night',
            'by' => 'Youth from the Peace Camp',
            'summary' => 'An evening of games, live music, quizzes and traditional food, where young people from every community meet and share their cultures.',
            'when_label' => 'Saturday, 5 December 2026 · 18:00',
            'link' => '/cultural-night',
            'color' => 'blue',
            'sort_order' => 0,
        ]);

        if (Faq::count() === 0) {
            $faqs = [
                ['Who can come to iCan?', 'Anyone who wants a good place to learn. University students from every faculty, high-school students and lifelong learners all study here.'],
                ['Does it cost anything?', 'No, using the study space is free.'],
                ['Can I come with my friends or study group?', 'Of course! Plenty of groups study here together. Just be considerate of people who need quiet.'],
                ['How does peer-to-peer mentoring work?', 'It is coming soon. Students will be able to register as a mentor in subjects they are good at, or ask for a mentor in subjects they find hard. Follow us to hear when sign-ups open.'],
            ];
            foreach ($faqs as $i => [$question, $answer]) {
                Faq::create(['question' => $question, 'answer' => $answer, 'sort_order' => $i]);
            }
        }

        if (Setting::get('contact') === null) {
            Setting::put('contact', [
                'address' => 'JNA b.b., Gostivar 1230',
                'mapUrl' => 'https://share.google/bqw7NxhKJBFc1J1SG',
                'email' => '',
                'phone' => '',
                'social' => [
                    ['label' => 'Instagram', 'href' => 'https://www.instagram.com/ican.yrc/'],
                    ['label' => 'Facebook', 'href' => 'https://www.facebook.com/ican.yrc'],
                ],
            ]);
        }

        if (Setting::get('hours') === null) {
            Setting::put('hours', [
                ['days' => 'Monday – Friday', 'hours' => '08:00 – 00:00'],
                ['days' => 'Saturday – Sunday', 'hours' => 'Closed'],
            ]);
        }
    }
}
