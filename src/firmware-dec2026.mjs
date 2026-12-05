const release = 'https://www.darkglass.com/products/darkglass-suite';
const manufacturer = 'https://www.linkedin.com/company/darkglass-electronics';
const capture = 'https://www.tone3000.com/blog/darkglass-anagram-nam-capture';
const newControl = (name, description, adjustment) => ({
  name, description, adjustment, evidence: 'official',
  explanationBasis: 'KosmOS 1.20.0 官方发布说明；调节建议为编辑参考',
  panelRefs: [],
});
const changes = {
  'factory-wauwa': [
    newControl('Intensity', '调整哇音滤波器的 Q 值，也就是扫频时共振峰的锐利程度。', '保持 Position 不变，比较共振峰是圆润还是突出，再用相同脚程听扫频。它不同于输出音量。'),
    newControl('Bypass Position', '调整表情踏板触发旁通的位置，不限于原来的 0 位置。', '用实际绑定的踏板慢扫，找准想旁通的停脚点；具体数值与触发边界以设备显示为准。'),
  ],
  'factory-pitch-bender': [
    newControl('Dry Level', '调整未移调原音的电平，弯音时可以同时保留正在弹的原音。', '只想听移调声时降低 Dry Level；想要原音和移调声叠加时少量加回干声，再匹配总响度。'),
  ],
};
export function applyDecember(block) {
  const controls = changes[block.id];
  if (!controls) return block;
  const previous = block.id === 'factory-wauwa'
    ? block.controls.map(c => c.name === 'Bypass at 0'
      ? {...c, explanationBasis: '旧版面板参考', description: '旧版面板记录：表情位置回到 0 时自动旁通。KosmOS 1.20.0 新增可调 Bypass Position；旧开关是否与新控件并存请以设备面板为准。'}
      : c)
    : block.controls;
  return {...block, controls: [...previous, ...controls],
    controlsFirmware: '1.20.0',
    note: block.note + ' 1.20.0 新参数已核对公开说明；旧参考图不标注新旋钮，不猜测数值范围、默认值或面板位置。',
    sources: [...block.sources, {label:'Darkglass 固件更新日志',url:release},
      {label:'Darkglass 官方发布动态（功能说明）',url:manufacturer}],
  };
}
export const captureSource = capture;
