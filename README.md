# Jules Motion Studio — Dark Tech Edition

استوديو موشن جرافيك عربي يعمل عبر GitHub Actions. المشروع الحالي ينتج فيديو شرح عمودي بعنوان **كيف تحمي كلمة مرورك؟** بأسلوب Dark Tech Cinematic: واجهات زجاجية، أزرق نيون، لمسات ذهبية، ورسوم تفاعلية متزامنة مع التعليق الصوتي.

## الإنتاج
- 1080×1920، 30fps، 50 ثانية.
- Remotion 4 + React + TypeScript.
- التعليق الصوتي العربي يُولّد في GitHub Actions بصوت Edge TTS: ar-SA-HamedNeural.
- MP4 يُرفع كـ GitHub Actions Artifact باسم `dark-tech-motion-video`.

## التشغيل
كل Push إلى `main` يشغّل فحص TypeScript ثم توليد التعليق الصوتي والرندر ورفع MP4. يمكن أيضاً تشغيل Workflow يدوياً من Actions.

## البنية
- `src/MainVideo.tsx`: المشاهد والحركة والرسوم.
- `src/Root.tsx`: إعداد التكوين.
- `public/narration.txt`: نص التعليق الصوتي.
- `.github/workflows/render.yml`: خط الإنتاج السحابي.
- `.agents/skills/dark-tech-motion/SKILL.md`: دليل الأسلوب القابل لإعادة الاستخدام.

## ملاحظة
لا يحتوي المستودع على ملف MP4 ثابت؛ الفيديو النهائي يُنتج داخل GitHub Actions ويُتاح من صفحة Artifacts الخاصة بالتشغيل.
