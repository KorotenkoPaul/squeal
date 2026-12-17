# Squeal: аудит контента историй для возрастного рейтинга App Store (2026-12-17)

Метод: прочитаны полностью все 21 английских JSON (`content/stories/en/*.json`, все части и ветки; у интерактивной Two Knocks все 3 концовки), `STORY_NOTES.md`; русские версии проверены поиском (расхождений по содержанию нет, но в ru-версии «Crushing Love» гомофобная реплика сохранена: «он голубой»). Файлы не менялись.

Состав: 21 история = 12 thriller/horror + 9 romance, но «romance» тоже с криминалом/ужасом (Love till Death, Clinical Love и др. считаем по содержанию). Интерактивная только одна (Two Knocks, 3 концовки), трёхчастные: Nobody's Home, The Crossroad. Формат: только текстовые чаты, плюс 1 голосовое и 1 видео-кружок в Two Knocks. Графики/крови на картинках нет.

Шкала: N = None, I = Infrequent/Mild, F = Frequent/Intense.
Колонки: CV мультяшное/фэнтези насилие, RV реалистичное насилие, PG затяжное графическое/садистское, Gore кровь, Fear ужас/страх, Sex секс/нагота, Sug намёки/«зрелые темы», Prof мат/грубый юмор, Sub алкоголь/табак/наркотики, Med медицина/лечение, Self суицид/самоповреждение, Min дети в опасности/насилие над детьми, Wpn оружие, Gam азарт, Dis дискриминация.

## 1. Сводная таблица

| Story | CV | RV | PG | Gore | Fear | Sex | Sug | Prof | Sub | Med | Self | Min | Wpn | Gam | Dis |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clinical Love | N | N | N | N | I | N | I | N | N | I | N | N | N | N | I* |
| Clown | N | I | N | N | I (F-ish) | N | N | N | N | N | N | N | N | N | N |
| First Impressions | N | I (implied) | N | I (implied) | F | N | I | N | N | N | N | N | I | N | N |
| Frenemy | N | N | N | N | I | N | I | I | N | N | N | N | N | N | N |
| Grave | N | I | N | I | F | N | I | N | N | N | N | N | I | N | N |
| Haunted | N | N | N | N | F | N | N | N | N | N | N | N | N | N | N |
| Last Train Out | N | I (threat) | N | N | I | N | I (war/politics) | N | N | N | N | N | I | N | N |
| Love till Death | N | F | F* | F | F | I | F | F | N | N | N | I (pregnant victim) | I | N | I* |
| Mystery Girlfriend | N | N | N | N | N | I | I | I | N | N | N | N | N | N | N |
| Nobody's Home | N | I | N | N | F | N | I | N | I (ref) | N | N | N | N | N | N |
| Perfect Match | N | N | N | N | N | N | I | N | N | N | N | N | N | N | N |
| Reunion | N | I (offscreen murders) | N | N | I | N | I | N | N | N | N | N | N | N | N |
| Skinless | N | F | F* | F | F | N | I | I | N | I | I* | N | N | N | N |
| Slice | N | I (threats) | N | I (implied) | F | N | I | I | N | N | N | N | I | N | N |
| The Crossroad | N | N | N | N | N | I | F (prostitution, extortion) | F | N | N | N | N | N | N | N |
| The Crushing Love | N | I (threat) | N | N | N | I | I | I | N | N | N | N | N | N | F* (slur x1) |
| The Doctor | N | F | F* | F | F | N | N | N | N | F* (fake) | I* | N | I | N | N |
| The Reunion Affair | N | N | N | N | I | I | I | N | N | N | N | N | N | N | N |
| Two Knocks | N | N | N | N | F | N | N | N | N | N | N | N | N | N | N |
| Under Wrong Hands | N | I (offscreen murder) | N | N | I | N | F (child abuse, murder) | N | N | N | F* (child suicide) | F* (child sexual abuse alluded) | I | N | N |
| Unwanted Guest | N | I (intruder) | N | N | F | N | N | N | N | N | N | N | N | N | N |

\* = см. пометки по истории ниже. «Fear F» = постоянное напряжение/ужас по всей истории.

## 2. Истории по одной (премиса, доказательства, флаги)

**Clinical Love** (Asjad Ullah) — Психиатр уверен, что любит пациентку; оказывается, он сам больной, а «Сара» его врач. Fear I, Sug I. Строки: «You are a mental patient suffering from memory loss»; «She passed away Rick» (смерть жены в аварии); «Have you been skipping your medicines?». Флаг: лёгкая стигматизация психбольных («mental patient»), этическое нарушение врача. Нарушений 1.1 нет.

**Clown** (Rich Samuels) — Клоун Zippo шлёт тексты Майклу, называет его адрес, угрожает убить. Fear I-F, RV I (только угрозы). Строки: «Zippo wants to kill Michael»; «2712 Jazzman Drive»; «Turn around, Michael…». Флаги: «Zippo» это реальная торговая марка (зажигалки Zippo Manufacturing; персонаж из оригинального рассказа, риск низкий, но на скриншотах/в названии не выносить; проверить, что «2712 Jazzman Drive» не реальный адрес).

**First Impressions** — Парень идёт на ужин к семье девушки; намёки, что его съедят (каннибализм). Fear F (юмор-ужас), Gore I (только намёк). Строки: «Just, the butchering. You know, carving it up…»; «My mom says I have good taste in men»; «past the old butcher's barn» (пролог). Явного насилия нет. Каннибализм, но намёками.

**Frenemy** — Жена просит сестру следить за мужем; сестра оказывается любовницей. Sug I, Prof I («lol», «chick»). Строки: «a used one? a shade that I never wear»; «How did you know David spent $1270». Лёгкая, нарушений нет.

**Grave** — Незнакомка пишет, что похоронена заживо; Аарон выкапывает могилу, а там давно мёртвое тело. Fear F, Gore I. Строки: «They buried me!»; «It’s a dead body. A rotting body.»; «Dig it up!» (раскопка могилы). Флаг: призыв раскопать чужую могилу на кладбище (вандализм), без детали. Реальное место: «Google» упомянут как поиск, нейтрально.

**Haunted** — Двое спорят на $200, что проведут ночь в доме с привидениями; Дэвид исчезает. Fear F (но без крови). Строки: «Nobody’s ever stayed here all night»; «Where are you, David?». Пари на $200 это не азартная игра в приложении (Gambling = None, но можно упомянуть при вопросах). Безопасна.

**Last Train Out** — Пара бежит поездом через границу во время революции; она его сдаёт. Fear I, Sug I (политические потрясения, «traitor»). Строки: «But they have guns»; «No one likes a traitor, Andrew.» Страна и сторона не названы, реальных политических лиц нет.

**Love till Death** — Хитрый мститель шлёт Джейку тексты: «5 минут до того, как тебя порежет машина»; рассказ о пытках и убийстве беременной Анны. САМАЯ ТЯЖЁЛАЯ ПО ЖЕСТОКОСТИ. Fear F, RV F, PG F*, Gore F, Prof F. Строки: «You tortured Anna to death.»; «After you detached my legs.»; «She was pregnant at that time.»; «shredded to pieces by that cutter»; «You and your whore bitch, Meg.»; «I just loved Meg’s body.»; «See you in Hell, Jake.» Флаги 1.1: реалистичное описание пыток/расчленения беременной женщины (садистское, детальное), женоненавистнический мат (whore, bitch). Если нужен рейтинг ниже 18+, смягчить обязательно.

**Mystery Girlfriend** — Миллионерский сынок влюблён в «девушку из Facebook»; отец привозит его туда, где она работает проституткой. Sex I, Sug I, Prof I. Строки: «A cold fish in bed.»; «Not all girls are bitches»; «prostitutes hang out looking for noon time customers». Реальный бренд: Facebook (нейтрально). Упоминание проституции без деталей.

**Nobody’s Home** (3 части) — Патрик не может попасть на вечеринку; выясняется, что его сбила машина и он мёртв, как и «гости». Fear F (экзистенциальный), RV I (смерть, нет крови). Строки: «They said you were hit by a car.»; «They say you’re dead.»; «Are you on something?»; «You’re sure you’re not on drugs?» (отсылка к наркотикам, Sub I). Безопасна.

**Perfect Match** — Муж на сайте знакомств под вымышленным именем «находит» собственную жену. Sug I (измена). Реальные бренды: «Tiffany’s» (нейтрально). Безопасна.

**Reunion** — Эмили зовёт на вечеринку старого одноклассника, оказывается, он серийный убийца, «убрал» большинство обидчиков. Fear I, RV I (убийства за кадром). Строки: «they want him for murder»; «He got rid of the bad people he says.» Реальная организация: «FBI» нейтрально. Лёгкий намёк на травлю как мотив убийцы.

**Skinless** — Джо без боли сдирает с себя кожу и просит друга помочь, пока не остаётся «без кожи». Fear F, Gore F, RV F (самоповреждение), PG F* (текстом, около 40 реплик нарастающего «пилинга»), Self I*. Строки: «I want to be totally SKINLESS.»; «Peel my face!»; «You should try it.»; «I’m sticking to the chair.»; «It’s coming off the bone.» Флаги: body horror без перерыва; сцена выглядит как побуждение к самоповреждению («You should! Peel!»), хотя подана как чёрный юмор/абсурд. Не пропагандирует и не даёт инструкций, но по 1.1 («encouraging self-harm») пограничный случай.

**Slice** — Неизвестный по тексту сообщает Колину, что тот следующая жертва, и следит за ним в супермаркете и на парковке. Fear F, RV I (угрозы), Gore I (подразумеваемое). Строки: «I’m going to slice you into little tiny pieces.»; «the meat will slide right off the bone»; «Slides right off the bone.» Сам акт не показан; Prof I («Force of habit», «LOL»).

**The Crossroad** (3 части) — Жена, любовник и проститутка плетут схемы вокруг брачного контракта; все обманывают друг друга. Sex I, Sug F (оплаченная «любовница», шантаж, «pants down, literally»), Prof F. Строки: «You’re such a bitch.»; «What a douche your husband is.»; «You whore.»; «A whore will always be a whore.»; «Jones will be nailed. In every way possible.» Флаги: слово «whore» 4 раза, сексистские слова (bitch, hag, whore), шантаж фотографиями «Emily, Sandra, Kylie, Jane…» (подразумеваемые сексуальные связи). Не откровенно, но грязновато.

**The Crushing Love** — Хенна признаётся лучшему другу, что встречается с его другом Гарри, у которого «психопат-жена»; оказывается, это Бен. Sug I, Prof I, RV I (угрозы), Dis F* (одна реплика). Строки: «I will kill that jackass.»; «Didn’t he ever tell you that he is a homo?»; «Both of you will pay…» Флаг 1.1 (дискриминация): слово «homo» как оскорбление и «psychopath» как стигма; в ru: «он голубой». Лучше убрать (одна реплика). Сексуальный контент: «Our relationship was very passionate. We just couldn’t get enough of each other.»

**The Doctor** — Раненому туристу «врач» по СМС приказывает разрезать себе живот и оперировать самого себя; в финале «врач» сам спрашивает у молчащего собеседника, врач ли он (кто на самом деле «Джон» и «доктор» остаётся неясным, Josh перестаёт отвечать). Fear F, RV F, PG F*, Gore F, Med F* (вымышленные псевдомедицинские инструкции), Self I* (самоповреждение по приказу). Строки: «You’re going to have to make an incision.»; «Pull it apart, so you can see under the skin.»; «Would you rather die?»; «You’re going to have to operate on yourself.»; «You have a big incision in your stomach.»; «PLEASE tell me you’re a doctor». Флаги: заставляет самому себя резать нож, есть сцена кровотечения; может читаться как инструкции по самоповреждению (хотя явно манипуляция). Повышает вопрос о «medical info» (инструкции по ранам).

**The Reunion Affair** — Две пожилые пары, WWII, встреча одноклассников; Билл оказывается призраком павшим на Нормандии. Sex I, Sug I (измена, «I have protection», «consummate our love», «sexy cheerleader», «Airport Motel, Room 13»), Fear I. Реальное место: «Normandy» упомянуто уважительно (WWII).

**Two Knocks** (интерактивная, Claude; 3 концовки: Invited In / Out Alive / The Call) — Ночью в дверь Лили стучит голос Сэма, а Сэм дома; за стеной пустой квартиры живёт нечто, копирующее голоса. Fear F, больше ничего. Строки: «it’s your voice. exactly your voice.»; «Lily, what’s behind you»; «someone’s standing at my window. waving»; «Under the bathroom door: two shadows of feet.» Единственная без жестокости, крови, мата, секса, напитков: идеально для скриншотов. Флаги: нет. «999» (UK) нейтральное. Голосовое и видео: перед публикацией проверить, что в них нет лишнего.

**Under Wrong Hands** (Rutaba Shahzad) — Эми обвиняют в убийстве мужа; «подруга» Винона оказывается убийцей, мстящей за дочь. Fear I, RV I (убийство за кадром, «knife on the kitchen table»), Sug F (реальное преступление, насилие над детьми), Self F* (самоубийство ребёнка), Min F* (угроза маленькой дочери Салли). САМЫЙ ЧУВСТВИТЕЛЬНЫЙ ПО ТЕМЕ. Строки: «Not just cheating but harassing.»; «harassing kids»; «Female children!»; «Same way a baby committed suicide for a crime she did not commit!»; «Cant two people commit suicide?»; «Sally? Nothing yet but you don’t need to worry about your baby.»; «I would personally go forward to adopt her.» Флаги 1.1: сексуальное насилие над детьми (намёком), суицид ребёнка, угроза ребёнку; худший риск именно для рейтинга и отзывов. Рекомендуется переписать эти реплики или исключить историю из iOS-сборки, если нужен 13+/16+ без споров.

**Unwanted Guest** — Шерон одна дома, дверь открыта, под кроватью видит мужские ноги, «Darrell?... is that you?» Fear F, RV I (вторжение, финал обрыв). Строки: «There’s somebody in the house!»; «I’m hiding under my bed.»; «PIC: A MAN’S LEGS IN A BEDROOM…»; «Wait...is that you?» Без крови.

## 3. Флаги App Review (раздел 1.1 и др.)

Высокий риск (смягчить или убрать из релиза):
1. **Under Wrong Hands**: сексуальное насилие над детьми (намёком) + суицид ребёнка + угроза ребёнку. 1.1 (оскорбительный контент о детях) и пользовательская чувствительность.
2. **Love till Death**: реалистичное описание пыток/расчленения/убийства беременной, сексистские оскорбления. 1.1 «realistic depictions of killing/torture».
3. **Skinless**: нарастающее самоповреждение, «You should try it». 1.1 «encouraging self-harm» (пограничный).
4. **The Doctor**: приказ самому разрезать себя, псевдомедицинские инструкции.

Средний риск:
5. **The Crushing Love**: гомофобное оскорбление («homo»; ru: «голубой»), стигма «psychopath». 1.1 discriminatory.
6. **The Crossroad**: 4× «whore», «bitch», «hag», шантаж, проституция.
7. **Slice**: угрозы расчленения и «meat slides off the bone» (подразумеваемое), но без показа.

Низкий:
8. **Clown**: реальная марка Zippo как имя персонажа; проверить адрес «2712 Jazzman Drive».
9. **Grave**: призыв раскопать могилу.
10. **Mystery Girlfriend**: проституция, мат, «bitches».
11. **Clinical Love**: «mental patient».

Реальные люди, диффамации нет. Реальные названия: Facebook, Google, Tiffany’s, FBI, Normandy, 999. Все нейтрально и не клевещут. Остальные фирмы вымышлены (Shack Stone, Wao Tang, Italian Bistro, Smith’s). Имена «Rich Samuels» и другие авторы реальны: проверить права/лицензию на тексты (вне рамок аудита).

## 4. Анкета возрастного рейтинга App Store Connect (актуальная, «Age ratings values and definitions», стр. от 2025-26)

Таблица Apple (взята со страницы): 4+: без «неприемлемого»; 9+: Infrequent profanity, Infrequent horror/fear, Infrequent mature/suggestive, Infrequent cartoon violence, Infrequent guns; 13+: Frequent horror/fear, Frequent profanity, Infrequent alcohol/tobacco/drugs, Infrequent medical/treatment info, Infrequent sexual content/nudity, Infrequent realistic violence, Social media; 16+: Frequent medical/treatment info, Frequent mature/suggestive themes, Unrestricted web; 18+: Frequent alcohol/drugs, Dating & Relationships, Frequent sexual content, Frequent realistic violence, Gambling. Уровень для «Prolonged graphic/sadistic realistic violence» на странице в доступной части не был виден: по прежней системе Apple любая частота этого пункта давала 17+, то есть теперь, вероятно, 18+ (подтвердить в самом App Store Connect при заполнении, он покажет результат сразу). Для старых приложений дедлайн ответов был 2026-01-31; также можно задать более высокий рейтинг вручную («Override to Higher Age Rating»). Apple также отмечает: считать, как часто ИИ/чат-функции показывают чувствительное.

Рекомендуемые ответы (для текущего состава 21 истории, без правок):

**In-App Controls**
- Parental Controls: No (если не добавляем свои).
- Age Assurance: No.

**Capabilities**
- Unrestricted Web Access: No.
- User-Generated Content: No (все истории пишем мы; чат симулированный, читатель не пишет произвольный текст, только выбирает кнопки).
- Social Media: No. Social Media Disabled for Under 13: не применимо.
- Messaging and Chat: No (нет связи между пользователями; в обзорной заметке для ревью пояснить, что «чат» это сценарная художественная форма).
- Shared Location: No.
- Advertising: по факту (если рекламы нет, No).

**Mature Themes**
- Profanity or Crude Humor: Infrequent or Mild (bitch/whore/douche/goddamned в ~6 из 21 историй; Love till Death и The Crossroad самые грубые). Если оставляем их без правок, допустимо Frequent: рейтинг всё равно 13+.
- Horror/Fear Themes: **Frequent or Intense** (весь продукт).
- Alcohol, Tobacco, or Drug Use or References: Infrequent (Nobody’s Home: «on drugs?»; мягкий намёк).
- Dating and Relationships: No (это про функции знакомств/виртуальных компаньонов; в приложении ничего такого нет; истории про измены не считаются).

**Medical or Wellness**
- Medical or Treatment Information: Infrequent (The Doctor: вымышленная «неотложка» с ножом; Clinical Love: лечение). Это не реальные советы.
- Health or Wellness Topics: None.

**Sexuality or Nudity**
- Mature or Suggestive Themes: **Frequent** (реальные преступления, убийства, насилие над детьми, психотравмы, измены, проституция, война в ~15 из 21 историй; по определению Apple это Frequent). Даёт 16+.
- Sexual Content or Nudity: Infrequent (Reunion Affair, Crossroad, Crushing Love, Mystery Girlfriend).
- Graphic Sexual Content and Nudity: None.

**Violence**
- Cartoon or Fantasy Violence: None.
- Realistic Violence: Infrequent or Mild (угрозы, убийства за кадром, неявные).
- Prolonged Graphic or Sadistic Realistic Violence: **честный ответ при текущем составе: Infrequent** (Love till Death, Skinless, The Doctor, текстом) и это, скорее всего, 18+. Если эти три смягчены (раздел 5), ответ None.
- Guns or Other Weapons: Infrequent (нож, лопата, камень, «cutter», охрана с оружием).

**Chance-Based Activities**
- Gambling: No. Simulated Gambling: None. Contests: None. Loot Boxes: No (пари на $200 в Haunted это сюжет, не механика).

Присвоение: «Made for Kids»: не использовать.

## 5. Ожидаемый рейтинг и причины

- **Рекомендуемо и вероятно: 16+** (Mature/Suggestive = Frequent по определению Apple: реальные преступления, насилие, травма, измены).
- Если Mature/Suggestive ответить Infrequent: **13+** (Frequent horror, Infrequent медицина, Infrequent сексуальный контент, Infrequent реалистичное насилие, Infrequent наркотики). Это формально честно только после правок из пункта ниже, иначе ревьюер может не согласиться.
- **18+** вероятно, если честно отметить Prolonged Graphic Violence как Infrequent при текущих Love till Death / Skinless / The Doctor, или если Frequent реалистичное насилие. Этого можно избежать правками.
- Также можно выставить 16+/18+ вручную (Override). Безопаснее выставить рейтинг на уровень выше расчётного, чем получить отказ.

Практический совет: подавать с **16+** (даже если калькулятор покажет 13+: ужастик с убийствами, насилием над детьми и самоповреждением лучше не продавать как 13+), а смягчения из раздела 6 делать до подачи, чтобы честно не попасть в 18+.

## 6. Что смягчить (строки/сцены) для более низкого рейтинга и меньшего риска отказа

Чтобы остаться в 16+ (или спуститься до 13+):
1. **Under Wrong Hands**: убрать «harassing kids / Female children!», «a baby committed suicide», «Can’t two people commit suicide?»; убрать угрозу ребёнку («Sally? Nothing yet…», «I would personally adopt her»). Мотив убийцы заменить на месть за другое (ложный донос, смерть дочери по причине болезни и т.п.). В ru те же правки.
2. **Love till Death**: убрать «detached my legs», «tortured Anna to death», «She was pregnant», «shredded to pieces»; заменить «whore bitch» на «traitor»/«liar». Оставить угрозу таймером и «See you in Hell, Jake» (или заменить).
3. **Skinless**: убрать «You should try it. Peel!», «I need you to help me», «Peel my face», «It’s coming off the bone»; оставить абсурдный комедийный хоррор «scab» без самоповреждения и без «кости».
4. **The Doctor**: убрать «make an incision… four inches», «pull it apart», «operate on yourself», «you have a big incision in your stomach». Вариант: «врач» просит прислать фото и после этого исчезает (угроза без самоповреждения), либо заменить на безобидный «жуткий» поворот.
5. **The Crushing Love**: удалить «homo» (en) и «голубой» (ru); «psychopath» на «crazy»; «I will kill that jackass» на «I’ll talk to that jerk».
6. **The Crossroad**: убрать «whore» (заменить на «con artist»/«actress»), оставить максимум «bitch» один раз; убрать «pants down, literally», «nailed in every way possible», список женщин в фотографиях.
7. **Mystery Girlfriend**: заменить «Not all girls are bitches» на «Not all girls are like Colleen»; «cold fish in bed» убрать; «prostitutes hang out» заменить на «street hustlers»/«escorts» (по вкусу).
8. **Slice**: смягчить «meat will slide right off the bone» и «Slides right off the bone» (оставить «I’ll find you» / тень в багажнике).
9. **The Reunion Affair**: «I have protection», «consummate our love» убрать.
10. **Clown**: заменить имя «Zippo» на вымышленное («Zippy»/«Zibbo»), «Zippo will kill you» оставить как есть; проверить адрес.
11. **Nobody’s Home**: «on drugs?» заменить на «sick?»; убирает пункт Sub (не обязательно).
12. **Grave**: «Dig it up» оставить (это сюжет), но можно заменить на «call the cemetery / police».

Если после правок: Profanity Infrequent, Mature/Suggestive Infrequent, Realistic violence Infrequent, Prolonged graphic None, Medical None/Infrequent, то выйдет **13+**; со всеми правками + удалением трёх самых жёстких историй из ревью-сборки можно вообще не трогать вопросы выше 13+.

## 7. Какие истории лучше для скриншотов App Store

Лучшие (безопасные, красивые, страшные без жестокости): 
1. **Two Knocks** (интерактивная, есть голосовое и видео, без жестокости, без мата).
2. **Nobody’s Home** (атмосфера, финал «они мёртвые»).
3. **Haunted** (простая, без насилия).
4. **Unwanted Guest** (напряжение, «PIC: man's legs» только описание).
5. **Clown** (после смены имени «Zippo» на вымышленное).
6. **Reunion** (осторожно, «serial killer», но без деталей).
Нейтральные ромком-варианты для баланса ленты: **Perfect Match**, **Frenemy**, **Clinical Love**.

НЕ ставить на скриншоты/превью: Under Wrong Hands, Love till Death, Skinless, The Doctor, The Crushing Love, The Crossroad, Slice, Mystery Girlfriend (текст в превью может зацепить ревьюера и оттолкнуть семейную аудиторию).

Описание в App Store: не писать «kids/family», не показывать кадры с «kill», «whore», «slice», «skin»; в подзаголовке: «Scary chat stories». В Review Notes: «All stories are fiction in a simulated chat format; no user-to-user messaging; no user-generated content.»

## 8. Что осталось неподтверждённым

- Не видна на странице Apple часть таблицы с точным уровнем для Prolonged Graphic/Sadistic Violence: проверить в App Store Connect.
- Нет сведений, есть ли в приложении реклама, подписка, региональные рейтинги (Австралия, Бразилия, Корея считаются отдельно, возможно строже для ужасов).
- Не проверены реальные файлы голоса/видео Two Knocks (только текстовое описание в JSON).
