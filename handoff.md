# Common Joint Disorders · Faculty handoff

[Open Common Joint Disorders](https://dr-garcia-joint-disorders.netlify.app/) · [GitHub](https://github.com/victogarcia4/joints-frequent-disorders) · [Chapters 7 and 8](https://dr-garcia-bones-and-joints.netlify.app/)

Open CH08 Video Review.html in the parent folder, then choose 04 Common Joint Disorders. The local master is Video/Common Joint Disorders.mp4. The 1080p and 720p encodes use H.264 video at 24 fps and AAC audio. Kokoro v1 af_heart narrates in American English. The master includes an English subtitle track, eight chapters and a credits marker.

## Checks

Both files decoded fully at 5,106 frames each, including the four-second credit sequence. All 54 caption cues match the 24 narration passages. Chrome played the master at 212.8 seconds. All 22 term links, the stills, eight chapter links, transcript, controls, atlas, exercises and four audio predictions passed automated checks. The normal and enlarged layouts were tested from 320 to 1366 CSS pixels. Axe-core reported no violations across the five study views with the condition index open.

## Visual sources and limitations

The supplied course outline guided the structure. Selected CGI tissue views from the arthritis lesson provide continuity. The new surfaces, including a revised meniscus close-up, use depth estimated from single views. Illustrated tissue changes, motion ranges and crystal sizes are simplified for teaching. The [model credits](app/ATTRIBUTION.md) and [license](app/LICENSE-MODELS.md) accompany adapted BodyParts3D shoulder and elbow meshes.

The supplied laboratory views below show anatomical context. They come from the 08 Skeletal Joints folder.

- 00:00 · Joint surfaces · skeletal_knee_joint_anterior_view.webp
- 00:06 · Osteoarthritis · skeletal_knee_joint_anterior_view.webp
- 00:24 · Rheumatoid arthritis · skeletal_synovial_joint_model_longitudinal_section_02.webp
- 00:52 · Gout · skeletal_foot_ankle_medial_section_oblique_view.webp
- 01:17 · Sprain · skeletal_foot_ankle_medial_section_view.webp
- 01:27 · Ligament tear · skeletal_foot_ankle_medial_section_view.webp
- 01:36 · Meniscal tear · skeletal_knee_joint_lateral_view_uncertain_01.webp
- 01:46 · Septic arthritis · skeletal_knee_joint_anterior_view.webp
- 02:00 · Dislocation · skeletal_shoulder_joint_anterior_oblique_view_set_2.webp
- 02:09 · Subluxation · skeletal_shoulder_joint_anterior_oblique_view_set_2.webp
- 02:15 · Joint instability · skeletal_shoulder_joint_anterior_oblique_view_set_2.webp
- 02:20 · Joint hypermobility · skeletal_elbow_joint_lateral_view_uncertain_02.webp
- 02:28 · Bursitis · skeletal_elbow_joint_lateral_view_uncertain_02.webp
- 02:38 · Adhesive capsulitis · skeletal_shoulder_joint_anterior_oblique_view_set_2.webp
- 02:46 · Contracture · skeletal_elbow_joint_lateral_view_uncertain_02.webp
- 02:58 · Tendinitis · skeletal_foot_ankle_medial_section_view_set_2.webp
- 03:08 · Tendinopathy · skeletal_foot_ankle_medial_section_view_set_2.webp
- 03:22 · Which structure changed? · skeletal_knee_joint_anterior_view.webp

## Deployment record

Dr. Garcia approved all four Chapter 8 videos on December 15, 2026. Netlify publishes the app directory from the main branch of this GitHub repository. Automatic builds are enabled. The 68 deployed files matched the [application revision](https://github.com/victogarcia4/joints-frequent-disorders/commit/708389931048bd7bb83043cc034f932ff9dd86c6). The server delivered video byte ranges with HTTP 206 and served the English captions as text/vtt.

Chrome checks on the public sites covered the eight lessons from the chapter home, playback and chapter seeking, English captions, playback speed, interactive transcripts, audio with still images, the atlas, narrated predictions, quiz scoring, retries and resets. All 22 term links in Common Joint Disorders opened the matching segment. Responsive checks covered 320 to 1366 CSS pixels, text up to 200%, additional spacing, high contrast and reduced motion. Axe-core reported no violations in the tested rule sets on the home and 40 activity views. Automated checks do not establish full accessibility conformance. Physical device and human screen reader reviews remain open.
