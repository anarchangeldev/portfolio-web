'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { CodeDeck, type Versions } from './CodeDeck';
import { useText } from './useText';

interface Rule {
  name: Text;
  text: Text;
  why: Text;
  code: Versions;
}

// A selection from the guide. All code is made up for this page.
const rules: Rule[] = [
  {
    name: { cs: 'Kontroly na začátek', en: 'Checks come first' },
    text: { cs: 'Každá na jednom řádku, bez závorek a bez else. Pak prázdný řádek a práce.', en: 'One line each, no braces and no else. Then a blank line, then the work.' },
    why: { cs: 'Co nemá projít, skončí hned. Zbytek metody už řeší jen to, co má dělat.', en: 'What shouldn’t pass ends right away. The rest of the method only deals with its job.' },
    code: {
      mine: `public Cup brew(Tea tea, int minutes) {
    if (tea == null) throw new IllegalArgumentException("No tea.");
    if (minutes <= 0) throw new IllegalArgumentException("No time.");

    return tea.steep(minutes);
}`,
      generic: `public Cup brew(Tea tea, int minutes) {
    if (tea != null) {
        if (minutes > 0) {
            return tea.steep(minutes);
        } else {
            throw new IllegalArgumentException("No time.");
        }
    } else {
        throw new IllegalArgumentException("No tea.");
    }
}`,
    },
  },
  {
    name: { cs: 'Streamy místo smyček', en: 'Streams over loops' },
    text: { cs: 'Jeden krok na řádek.', en: 'One step per line.' },
    why: { cs: 'Je vidět, co se s daty děje, krok po kroku. Ne jak se počítá index.', en: 'You see what happens to the data, step by step. Not how an index is counted.' },
    code: {
      mine: `return teas.stream()
        .filter(Tea::isInStock)
        .map(Tea::getName)
        .toList();`,
      generic: `List<String> names = new ArrayList<>();
for (Tea tea : teas) {
    if (tea.isInStock()) {
        names.add(tea.getName());
    }
}
return names;`,
    },
  },
  {
    name: { cs: 'Třída se čte jako noviny', en: 'A class reads like a newspaper' },
    text: { cs: 'Nahoře to hlavní, pomocná metoda hned pod tím, kdo ji volá.', en: 'The main thing on top, each helper right below its caller.' },
    why: { cs: 'Čteš shora a detaily otevřeš, až když je potřebuješ.', en: 'You read from the top and open the details only when you need them.' },
    code: {
      mine: `public Cup serve(Order order) {
    Tea tea = pick(order);

    return pour(tea);
}

private Tea pick(Order order) {
    return menu.get(order.getTeaId());
}

private Cup pour(Tea tea) {
    return new Cup(tea);
}`,
      generic: `private Cup pour(Tea tea) {
    return new Cup(tea);
}

private Tea pick(Order order) {
    return menu.get(order.getTeaId());
}

public Cup serve(Order order) {
    return pour(pick(order));
}`,
    },
  },
  {
    name: { cs: 'Krátká jména', en: 'Short names' },
    text: { cs: 'Co nejkratší, dokud je jasné, o co jde.', en: 'As short as possible while still clear.' },
    why: { cs: 'Kontext už dává třída a typy.', en: 'The class and the types already give the context.' },
    code: {
      mine: `class TeaLabels {

    Label create(Tea tea) { … }

}`,
      generic: `class TeaLabels {
    Label createTeaLabelFromTea(Tea teaToLabel) { … }
}`,
    },
  },
  {
    name: { cs: 'Typ je vidět', en: 'Types stay visible' },
    text: { cs: 'var jen tam, kde je typ zřejmý z pravé strany.', en: 'var only where the right side makes the type obvious.' },
    why: { cs: 'Z výsledku cizí metody typ nepoznáš, a u ceny na něm záleží.', en: 'You can’t tell the type from a method call, and for a price it matters.' },
    code: {
      mine: `var basket = new ArrayList<Tea>();
Money price = shop.priceOf(tea);`,
      generic: `ArrayList<Tea> basket = new ArrayList<Tea>();
var price = shop.priceOf(tea);`,
    },
  },
  {
    name: { cs: 'peek nic nemění', en: 'peek changes nothing' },
    text: { cs: 'Práce patří do map nebo do forEach.', en: 'Work belongs in map or forEach.' },
    why: { cs: 'Stream smí peek přeskočit. Tady by na polici nemuselo přibýt nic.', en: 'A stream may skip peek. Here the shelf could stay empty.' },
    code: {
      mine: `teas.forEach(shelf::add);
int count = teas.size();`,
      generic: `long count = teas.stream()
        .peek(shelf::add)
        .count();`,
    },
  },
  {
    name: { cs: 'Zalogovat, nebo vyhodit', en: 'Log it or throw it' },
    text: { cs: 'Stejnou věc jen jednou.', en: 'The same thing only once.' },
    why: { cs: 'Výjimka dojde až k uživateli a zprávu nese sama.', en: 'The exception travels up to the user and carries the message itself.' },
    code: {
      mine: `try {
    return read(menu);
} catch (IOException e) {
    throw new IllegalStateException("Menu is not readable.", e);
}`,
      generic: `try {
    return read(menu);
} catch (IOException e) {
    log.error("Menu is not readable.", e);
    throw new IllegalStateException("Menu is not readable.", e);
}`,
    },
  },
  {
    name: { cs: 'Vedlejší věc nesmí shodit hlavní', en: 'Side jobs can’t break the main one' },
    text: { cs: 'Má vlastní try a chybu jen zapíše.', en: 'They get their own try and only log the error.' },
    why: { cs: 'Kvůli neodeslanému e-mailu nemá spadnout uložená objednávka.', en: 'An unsent email is no reason to fail a saved order.' },
    code: {
      mine: `Order saved = orders.save(order);

try {
    mail.confirm(saved);
} catch (Exception e) {
    log.error("Order {} not confirmed", saved.getId(), e);
}`,
      generic: `Order saved = orders.save(order);
mail.confirm(saved);`,
    },
  },
];

const why: Text = { cs: 'Proč', en: 'Why' };
const pickRule: Text = { cs: 'Pravidla', en: 'Rules' };

export function RuleBook() {
  const tx = useText();
  const [picked, setPicked] = useState(0);
  const rule = rules[picked];

  return (
    <div className="book">
      <ul aria-label={tx(pickRule)}>
        {rules.map((r, i) => (
          <li key={r.name.en}><button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{tx(r.name)}</button></li>
        ))}
      </ul>
      <div>
        <div className="say-rule" aria-live="polite">
          <h3>{tx(rule.name)}</h3>
          <p>{tx(rule.text)}</p>
          <p><b>{tx(why)}:</b> {tx(rule.why)}</p>
        </div>
        {/* a new deck for each rule, so it always starts with "my style" */}
        <CodeDeck key={picked} code={rule.code} />
      </div>
    </div>
  );
}
