import React from 'react';
import {ChevronUp, ChevronLeft, ChevronRight, ChevronDown} from 'lucide-react';

const arrows = [
  ['up', ChevronUp, '上一个条目', '向上滚动对比'],
  ['left', ChevronLeft, '上一个分区', '上一个对比页'],
  ['right', ChevronRight, '下一个分区', '下一个对比页'],
  ['down', ChevronDown, '下一个条目', '向下滚动对比'],
];

export function DeviceKeys({press, active, comparison, ready, canConfirm}) {
  const attrs = id => ({
    'data-key': id,
    'data-down': active === id,
    onClick: () => press(id)
  });
  return <div className="device-keys">
    <div className="dpad" role="group" aria-label="图鉴方向键">
      {arrows.map(([id, Icon, label, compareLabel]) =>
        <button key={id} className={'dpad-'+id} {...attrs(id)}
          disabled={comparison && !ready && ['left','right'].includes(id)}
          aria-label={comparison ? compareLabel : label}>
          <Icon/>
        </button>)}
      <i aria-hidden="true" />
    </div>
    <button className="hardware-key" {...attrs('a')} disabled={!canConfirm}>
      <i aria-hidden="true">A</i>
      <span>{comparison && ready ? 'A 换边' : 'A 确认'}</span>
    </button>
    <button className="hardware-key" {...attrs('b')}>
      <i aria-hidden="true">B</i>
      <span>B 返回</span>
    </button>
    <div className="speaker" aria-hidden="true"><i/><i/><i/><i/><i/></div>
  </div>;
}
