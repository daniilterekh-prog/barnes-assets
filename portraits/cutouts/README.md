# Эксперты CTA — отдельные PNG без фона

Прямые изображения с прозрачным alpha-каналом. Проверены 27.11.2026.

- [Денис Перковский](denis-perkovsky.png) — 1024 × 1536.
- [Людмила Белоусова](ludmila-belousova.png) — 1122 × 1402.
- [Алина Медведева](alina-medvedeva.png) — 582 × 780.
- [Руслан Прус](ruslan-prus.png) — 834 × 889.

Денис — побайтная копия существующего CTA-cutout PNG; Людмила — побайтная копия существующего цветного прозрачного портрета от10.11. У Руслана по запросу27.11 заменена только [обложка журнала на BARN Estate](../ruslan-prus/magazine-estate/README.md), остальные пиксели портрета и прозрачность сохранены. Портреты заново не генерировались. У Алины прозрачной версии в проверенных материалах не было: из существующего CTA выделен человек с журналом с помощью локальной U2Net-сегментации. Изменён только alpha-канал и кадрирование; RGB-пиксели портрета и журнальная надпись сохранены буквально.

## Источники и проверка

- Денис: [действующий PNG](https://daniilterekh-prog.github.io/barn-estate-homepage-clone/kurortnaya/assets/denis-perkovsky-cutout.png).
- Руслан: [действующий PNG](https://daniilterekh-prog.github.io/barn-estate-homepage-clone/gorodskaya-nedvizhimost/assets/cta-ruslan-cutout.png).
- Людмила: [исходный цветной PNG и его происхождение](../ludmila-belousova/2026-11-10/README.md).
- Алина: [исходная композиция CTA](https://daniilterekh-prog.github.io/barn-estate-homepage-clone/kommercheskaya-nedvizhimost/assets/cta-alina-unified-v2.png).

[Размеры, прозрачность, SHA-256, параметры и модель выделения](verification.json). Модель получена из официального релиза danielgatis/rembg; контрольная сумма MD5 проверена. Маска рассчитана локально, фото никуда не отправлялось. Вырезка просмотрена на белом фоне; все четыре PNG декодированы, проверены размеры и прозрачные пиксели. Действующие страницы и CTA на сайтах не менялись.
