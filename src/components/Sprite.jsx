/* 爪印 sprite（同文档 <use>） */
export default function Sprite() {
  return (
    <svg style={{ display: 'none' }} aria-hidden="true" focusable="false"><defs>
      <symbol id="zz-paw" viewBox="0 0 40 40">
        <g>
          <ellipse cx="20" cy="26" rx="10" ry="8.5"/>
          <ellipse cx="8" cy="14" rx="4.4" ry="5.6" transform="rotate(-18 8 14)"/>
          <ellipse cx="17" cy="9.5" rx="4.4" ry="5.8"/>
          <ellipse cx="27" cy="11" rx="4.4" ry="5.6" transform="rotate(15 27 11)"/>
          <ellipse cx="34" cy="19" rx="4" ry="5" transform="rotate(35 34 19)"/>
        </g>
      </symbol>
    </defs></svg>
  );
}

export const Paw = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true"><use href="#zz-paw"></use></svg>
);
