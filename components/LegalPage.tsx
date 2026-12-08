import { Fragment } from 'react';

type Item = { tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'li'; text: string };

export default function LegalPage({ eyebrow, items }: { eyebrow: string; items: Item[] }) {
  // Collect consecutive <li> items into a <ul>
  const blocks: React.ReactNode[] = [];
  let listBuffer: Item[] = [];
  const flushList = (key: number) => {
    if (listBuffer.length) {
      blocks.push(
        <ul key={`ul-${key}`}>
          {listBuffer.map((it, i) => (
            <li key={i}>{it.text}</li>
          ))}
        </ul>,
      );
      listBuffer = [];
    }
  };
  items.forEach((it, i) => {
    if (it.tag === 'li') {
      listBuffer.push(it);
      return;
    }
    flushList(i);
    const Tag = it.tag as React.ElementType;
    blocks.push(<Tag key={i}>{it.text}</Tag>);
  });
  flushList(items.length);

  return (
    <div className="page legal">
      <p className="kick">{eyebrow}</p>
      {blocks.map((b, i) => (
        <Fragment key={i}>{b}</Fragment>
      ))}
    </div>
  );
}
