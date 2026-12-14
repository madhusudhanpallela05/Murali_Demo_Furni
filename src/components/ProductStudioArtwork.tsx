import React from 'react';
import { IllustrationVariant } from '../types/furniture';

interface ProductStudioArtworkProps {
  variant: IllustrationVariant;
  accentHex?: string;
  title?: string;
  dimensions?: string;
  blueprintMode?: boolean;
  className?: string;
}

/**
 * Gallery-grade architectural studio furniture illustration engine.
 * Dynamically adapts wood/upholstery finish to the customer's selected color swatch
 * and supports a dimension-blueprint view for Product Details gallery thumbnails.
 */
export const ProductStudioArtwork: React.FC<ProductStudioArtworkProps> = ({
  variant,
  accentHex = '#38271D',
  dimensions,
  blueprintMode = false,
  className = '',
}) => {
  const isLightTone = (hex: string) => {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return false;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 165;
  };

  const primaryTone = accentHex || '#38271D';
  const isLight = isLightTone(primaryTone);
  const woodTone = isLight ? '#5B402E' : primaryTone;
  const fabricTone = isLight ? primaryTone : '#ECE4D7';
  const fabricShade = isLight ? '#D9CEBD' : '#DCD2C2';
  const brass = '#B58B52';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center select-none ${
        blueprintMode ? 'bg-[#F8F5EF]' : 'bg-gradient-to-b from-[#FAF8F4] via-[#F5F0E7] to-[#EDE5D7]'
      } ${className}`}
    >
      {/* Subtle architectural grid lines in blueprint mode */}
      {blueprintMode && (
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,39,29,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,39,29,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      )}

      {/* Soft studio floor line */}
      <div className="absolute inset-x-0 bottom-[16%] h-px bg-[#38271D]/10 pointer-events-none" />

      <svg
        viewBox="0 0 400 280"
        className="w-full h-full max-w-[92%] max-h-[88%] drop-shadow-[0_14px_20px_rgba(56,39,29,0.10)]"
        role="img"
        aria-label="Furniture studio illustration"
      >
        {/* Floor contact shadow */}
        <ellipse cx="200" cy="236" rx="135" ry="11" fill="rgba(56,39,29,0.08)" />

        {/* SOFAS & SEATING */}
        {(variant === 'carved-sofa' || variant === 'chesterfield-sofa' || variant === 'loveseat') && (
          <g>
            {/* Legs */}
            <rect x="78" y="205" width="10" height="26" rx="2" fill={woodTone} />
            <rect x="312" y="205" width="10" height="26" rx="2" fill={woodTone} />
            {variant !== 'loveseat' && <rect x="195" y="208" width="10" height="22" rx="2" fill={woodTone} />}
            {/* Carved crest for Royal Wooden Sofa */}
            {variant === 'carved-sofa' && (
              <path
                d="M72 135 C95 108, 150 112, 200 94 C250 112, 305 108, 328 135 L328 188 L72 188 Z"
                fill={woodTone}
              />
            )}
            {/* Backrest */}
            <rect
              x={variant === 'loveseat' ? 92 : 76}
              y={variant === 'carved-sofa' ? 114 : 112}
              width={variant === 'loveseat' ? 216 : 248}
              height="68"
              rx="14"
              fill={fabricTone}
              stroke={woodTone}
              strokeWidth={variant === 'carved-sofa' ? '5' : '2'}
            />
            {/* Tufting dots for Chesterfield */}
            {variant === 'chesterfield-sofa' && (
              <g fill={woodTone} opacity="0.45">
                <circle cx="122" cy="134" r="2.6" />
                <circle cx="162" cy="134" r="2.6" />
                <circle cx="200" cy="134" r="2.6" />
                <circle cx="238" cy="134" r="2.6" />
                <circle cx="278" cy="134" r="2.6" />
                <circle cx="142" cy="152" r="2.6" />
                <circle cx="181" cy="152" r="2.6" />
                <circle cx="219" cy="152" r="2.6" />
                <circle cx="258" cy="152" r="2.6" />
              </g>
            )}
            {/* Seat cushions */}
            <rect
              x={variant === 'loveseat' ? 96 : 82}
              y="165"
              width={variant === 'loveseat' ? 102 : 78}
              height="30"
              rx="6"
              fill={fabricShade}
              stroke={woodTone}
              strokeWidth="1.5"
            />
            <rect
              x={variant === 'loveseat' ? 202 : 162}
              y="165"
              width={variant === 'loveseat' ? 102 : 76}
              height="30"
              rx="6"
              fill={fabricShade}
              stroke={woodTone}
              strokeWidth="1.5"
            />
            {variant !== 'loveseat' && (
              <rect
                x="240"
                y="165"
                width="78"
                height="30"
                rx="6"
                fill={fabricShade}
                stroke={woodTone}
                strokeWidth="1.5"
              />
            )}
            {/* Armrests */}
            <rect
              x={variant === 'loveseat' ? 76 : 58}
              y="138"
              width="26"
              height="62"
              rx="10"
              fill={fabricTone}
              stroke={woodTone}
              strokeWidth="2.5"
            />
            <rect
              x={variant === 'loveseat' ? 298 : 316}
              y="138"
              width="26"
              height="62"
              rx="10"
              fill={fabricTone}
              stroke={woodTone}
              strokeWidth="2.5"
            />
            {/* Wood plinth */}
            <rect
              x={variant === 'loveseat' ? 76 : 58}
              y="194"
              width={variant === 'loveseat' ? 248 : 284}
              height="14"
              rx="3"
              fill={woodTone}
            />
          </g>
        )}

        {variant === 'l-sofa' && (
          <g>
            <rect x="48" y="198" width="304" height="14" rx="3" fill={woodTone} />
            <rect x="54" y="212" width="10" height="20" fill={woodTone} />
            <rect x="210" y="212" width="10" height="20" fill={woodTone} />
            <rect x="336" y="212" width="10" height="20" fill={woodTone} />
            <rect x="52" y="114" width="296" height="62" rx="10" fill={fabricTone} stroke={woodTone} strokeWidth="2" />
            <rect x="56" y="168" width="90" height="30" rx="6" fill={fabricShade} stroke={woodTone} strokeWidth="1.2" />
            <rect x="148" y="168" width="90" height="30" rx="6" fill={fabricShade} stroke={woodTone} strokeWidth="1.2" />
            {/* Chaise extension */}
            <rect x="240" y="168" width="108" height="46" rx="8" fill={fabricTone} stroke={woodTone} strokeWidth="1.5" />
            <rect x="44" y="138" width="18" height="62" rx="6" fill={woodTone} />
            <rect x="338" y="138" width="18" height="62" rx="6" fill={woodTone} />
          </g>
        )}

        {/* BEDS & MATTRESS */}
        {(variant === 'king-storage-bed' || variant === 'queen-bed' || variant === 'upholstered-bed') && (
          <g>
            {/* Headboard */}
            <rect
              x="76"
              y="72"
              width="248"
              height="94"
              rx={variant === 'upholstered-bed' ? '14' : '4'}
              fill={variant === 'upholstered-bed' ? fabricTone : woodTone}
              stroke={woodTone}
              strokeWidth="4"
            />
            {variant === 'king-storage-bed' && (
              <g stroke="rgba(248,245,239,0.18)" strokeWidth="2">
                {Array.from({ length: 16 }).map((_, i) => (
                  <line key={i} x1={94 + i * 14} y1="80" x2={94 + i * 14} y2="144" />
                ))}
              </g>
            )}
            {/* Pillows */}
            <rect x="96" y="128" width="94" height="32" rx="10" fill="#F8F5EF" stroke={woodTone} strokeWidth="1.2" />
            <rect x="210" y="128" width="94" height="32" rx="10" fill="#F8F5EF" stroke={woodTone} strokeWidth="1.2" />
            {/* Mattress & Duvet */}
            <rect x="74" y="154" width="252" height="36" rx="5" fill="#F4EFE6" stroke={woodTone} strokeWidth="1.5" />
            <rect x="74" y="170" width="252" height="22" rx="3" fill={fabricShade} />
            {/* Bed Base / Storage Box */}
            <rect x="70" y="190" width="260" height="34" rx="3" fill={woodTone} />
            {variant === 'king-storage-bed' && (
              <line x1="200" y1="192" x2="200" y2="222" stroke={brass} strokeWidth="1.5" opacity="0.7" />
            )}
            <rect x="78" y="224" width="12" height="10" fill={woodTone} />
            <rect x="310" y="224" width="12" height="10" fill={woodTone} />
          </g>
        )}

        {variant === 'mattress' && (
          <g>
            <rect x="64" y="138" width="272" height="72" rx="10" fill="#F7F4EE" stroke={woodTone} strokeWidth="2" />
            <rect x="64" y="168" width="272" height="14" fill={fabricShade} />
            <line x1="76" y1="152" x2="324" y2="152" stroke={brass} strokeWidth="1.5" strokeDasharray="6 4" />
            <rect x="88" y="124" width="84" height="18" rx="7" fill="#FFFFFF" stroke="#D8CEBE" strokeWidth="1.5" />
            <rect x="228" y="124" width="84" height="18" rx="7" fill="#FFFFFF" stroke="#D8CEBE" strokeWidth="1.5" />
          </g>
        )}

        {/* DINING TABLES */}
        {(variant === 'dining-6-marble' || variant === 'dining-4-wood' || variant === 'dining-classic') && (
          <g>
            {/* Background Chairs */}
            <rect x="108" y="106" width="38" height="58" rx="5" fill={fabricTone} stroke={woodTone} strokeWidth="2" />
            <rect x="181" y="106" width="38" height="58" rx="5" fill={fabricTone} stroke={woodTone} strokeWidth="2" />
            {variant !== 'dining-4-wood' && (
              <rect x="254" y="106" width="38" height="58" rx="5" fill={fabricTone} stroke={woodTone} strokeWidth="2" />
            )}
            {/* Table Legs */}
            <rect x={variant === 'dining-4-wood' ? 96 : 74} y="164" width="12" height="68" fill={woodTone} />
            <rect x={variant === 'dining-4-wood' ? 292 : 314} y="164" width="12" height="68" fill={woodTone} />
            {/* Table Top */}
            <rect
              x={variant === 'dining-4-wood' ? 84 : 60}
              y="150"
              width={variant === 'dining-4-wood' ? 232 : 280}
              height="16"
              rx="3"
              fill={variant === 'dining-4-wood' ? woodTone : '#E5DCCD'}
              stroke={woodTone}
              strokeWidth="2"
            />
            {/* Front Chairs */}
            <rect x="116" y="176" width="40" height="22" rx="4" fill={fabricShade} stroke={woodTone} strokeWidth="2" />
            <rect x="120" y="198" width="6" height="36" fill={woodTone} />
            <rect x="146" y="198" width="6" height="36" fill={woodTone} />
            <rect x="244" y="176" width="40" height="22" rx="4" fill={fabricShade} stroke={woodTone} strokeWidth="2" />
            <rect x="248" y="198" width="6" height="36" fill={woodTone} />
            <rect x="274" y="198" width="6" height="36" fill={woodTone} />
          </g>
        )}

        {/* WARDROBES */}
        {(variant === 'sliding-wardrobe' || variant === 'hinged-wardrobe' || variant === 'mirror-wardrobe') && (
          <g>
            <rect
              x={variant === 'mirror-wardrobe' ? 115 : 85}
              y="54"
              width={variant === 'mirror-wardrobe' ? 170 : 230}
              height="176"
              rx="4"
              fill={woodTone}
            />
            {variant === 'sliding-wardrobe' && (
              <>
                <rect x="94" y="64" width="68" height="156" fill={fabricTone} opacity="0.22" />
                <rect x="166" y="64" width="68" height="156" fill={fabricTone} opacity="0.28" />
                <rect x="238" y="64" width="68" height="156" fill={fabricTone} opacity="0.22" />
                <rect x="155" y="128" width="3" height="28" rx="1.5" fill={brass} />
                <rect x="242" y="128" width="3" height="28" rx="1.5" fill={brass} />
              </>
            )}
            {variant === 'hinged-wardrobe' && (
              <>
                <rect x="93" y="62" width="68" height="160" fill="none" stroke="rgba(248,245,239,0.22)" strokeWidth="1.5" />
                <rect x="166" y="62" width="68" height="160" fill="none" stroke="rgba(248,245,239,0.22)" strokeWidth="1.5" />
                <rect x="239" y="62" width="68" height="160" fill="none" stroke="rgba(248,245,239,0.22)" strokeWidth="1.5" />
                <circle cx="154" cy="142" r="3" fill={brass} />
                <circle cx="173" cy="142" r="3" fill={brass} />
                <circle cx="246" cy="142" r="3" fill={brass} />
              </>
            )}
            {variant === 'mirror-wardrobe' && (
              <>
                <rect x="124" y="64" width="72" height="156" fill="#E3ECEE" stroke={brass} strokeWidth="1.5" />
                <line x1="136" y1="84" x2="174" y2="122" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" />
                <rect x="202" y="64" width="74" height="156" fill="none" stroke="rgba(248,245,239,0.25)" strokeWidth="1.5" />
                <rect x="208" y="132" width="3" height="20" fill={brass} />
              </>
            )}
          </g>
        )}

        {/* OFFICE CHAIRS & RECLINERS */}
        {(variant === 'executive-chair' || variant === 'mesh-chair') && (
          <g>
            {/* Base & Casters */}
            <rect x="195" y="176" width="10" height="36" fill="#2B2B2B" />
            <path d="M152 224 L200 206 L248 224" stroke="#2B2B2B" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="152" cy="229" r="5" fill={brass} />
            <circle cx="200" cy="229" r="5" fill={brass} />
            <circle cx="248" cy="229" r="5" fill={brass} />
            {/* Seat */}
            <rect x="148" y="162" width="104" height="18" rx="7" fill={primaryTone} stroke={woodTone} strokeWidth="2" />
            {/* Backrest */}
            <rect
              x="156"
              y="70"
              width="88"
              height="94"
              rx="18"
              fill={variant === 'mesh-chair' ? '#363636' : primaryTone}
              stroke={woodTone}
              strokeWidth="3"
            />
            {variant === 'mesh-chair' && (
              <rect x="168" y="82" width="64" height="68" rx="10" fill="rgba(255,255,255,0.12)" />
            )}
            {/* Armrests */}
            <path d="M148 164 L140 132 L162 132" stroke={woodTone} strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M252 164 L260 132 L238 132" stroke={woodTone} strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        )}

        {variant === 'executive-desk' && (
          <g>
            <rect x="64" y="114" width="272" height="14" rx="2" fill={woodTone} />
            <rect x="74" y="128" width="68" height="102" rx="2" fill={woodTone} />
            <rect x="82" y="138" width="52" height="24" fill="none" stroke={brass} strokeWidth="1.2" />
            <rect x="82" y="170" width="52" height="24" fill="none" stroke={brass} strokeWidth="1.2" />
            <rect x="314" y="128" width="14" height="102" fill={woodTone} />
            {/* Brass Lamp Accent */}
            <rect x="268" y="110" width="24" height="4" fill={brass} />
            <path d="M280 110 L272 78 L294 74" stroke={brass} strokeWidth="3" fill="none" />
          </g>
        )}

        {(variant === 'recliner' || variant === 'teak-armchair' || variant === 'accent-chair') && (
          <g>
            <rect x="134" y="92" width="132" height="82" rx="20" fill={fabricTone} stroke={woodTone} strokeWidth="3" />
            <rect x="120" y="148" width="160" height="44" rx="10" fill={fabricShade} stroke={woodTone} strokeWidth="2.5" />
            <rect x="114" y="132" width="24" height="58" rx="8" fill={fabricTone} stroke={woodTone} strokeWidth="2.5" />
            <rect x="262" y="132" width="24" height="58" rx="8" fill={fabricTone} stroke={woodTone} strokeWidth="2.5" />
            {variant === 'recliner' ? (
              <rect x="134" y="192" width="132" height="24" rx="6" fill={woodTone} />
            ) : (
              <>
                <rect x="128" y="192" width="10" height="38" rx="2" fill={woodTone} />
                <rect x="262" y="192" width="10" height="38" rx="2" fill={woodTone} />
              </>
            )}
          </g>
        )}

        {/* TV UNITS */}
        {(variant === 'tv-unit-low' || variant === 'tv-unit-fluted' || variant === 'tv-unit-wall') && (
          <g>
            {variant === 'tv-unit-wall' && (
              <rect x="64" y="54" width="272" height="132" rx="3" fill="#EAE2D4" stroke={woodTone} strokeWidth="2" />
            )}
            {/* Screen silhouette */}
            <rect x="124" y="76" width="152" height="86" rx="3" fill="#252525" stroke={brass} strokeWidth="1.5" />
            <rect x="195" y="162" width="10" height="12" fill="#252525" />
            {/* Console */}
            <rect x="60" y="174" width="280" height="44" rx="3" fill={woodTone} />
            <rect x="70" y="182" width="82" height="28" fill="rgba(248,245,239,0.16)" stroke={brass} strokeWidth="1" />
            <rect x="159" y="182" width="82" height="28" fill="rgba(248,245,239,0.08)" />
            <rect x="248" y="182" width="82" height="28" fill="rgba(248,245,239,0.16)" stroke={brass} strokeWidth="1" />
            <rect x="74" y="218" width="10" height="16" fill={woodTone} />
            <rect x="316" y="218" width="10" height="16" fill={woodTone} />
          </g>
        )}

        {/* DRESSING TABLES */}
        {(variant === 'dressing-arch' || variant === 'dressing-compact' || variant === 'dressing-vanity') && (
          <g>
            {/* Mirror */}
            <path
              d={
                variant === 'dressing-arch'
                  ? 'M146 146 L146 84 A54 54 0 0 1 254 84 L254 146 Z'
                  : 'M146 56 L254 56 L254 146 L146 146 Z'
              }
              fill="#E5ECEE"
              stroke={brass}
              strokeWidth="3.5"
            />
            <line x1="166" y1="84" x2="216" y2="124" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
            {/* Vanity Table */}
            <rect x="108" y="146" width="184" height="32" rx="3" fill={woodTone} />
            <rect x="118" y="153" width="76" height="18" fill="none" stroke={brass} strokeWidth="1.2" />
            <rect x="206" y="153" width="76" height="18" fill="none" stroke={brass} strokeWidth="1.2" />
            <rect x="116" y="178" width="10" height="54" fill={woodTone} />
            <rect x="274" y="178" width="10" height="54" fill={woodTone} />
            {/* Stool */}
            <rect x="174" y="192" width="52" height="16" rx="5" fill={fabricTone} stroke={woodTone} strokeWidth="1.5" />
            <rect x="180" y="208" width="6" height="24" fill={woodTone} />
            <rect x="214" y="208" width="6" height="24" fill={woodTone} />
          </g>
        )}

        {/* COFFEE TABLES */}
        {(variant === 'coffee-designer' || variant === 'coffee-round' || variant === 'coffee-nesting') && (
          <g>
            {variant === 'coffee-round' ? (
              <>
                <ellipse cx="200" cy="146" rx="112" ry="22" fill={fabricTone} stroke={woodTone} strokeWidth="3" />
                <rect x="150" y="164" width="32" height="64" rx="4" fill={woodTone} />
                <rect x="218" y="164" width="32" height="64" rx="4" fill={woodTone} />
              </>
            ) : variant === 'coffee-nesting' ? (
              <>
                <ellipse cx="168" cy="144" rx="88" ry="18" fill={woodTone} stroke={brass} strokeWidth="1.5" />
                <line x1="112" y1="158" x2="112" y2="226" stroke="#252525" strokeWidth="5" />
                <line x1="224" y1="158" x2="224" y2="226" stroke="#252525" strokeWidth="5" />
                <ellipse cx="256" cy="168" rx="64" ry="14" fill={fabricTone} stroke={woodTone} strokeWidth="2.5" />
                <line x1="216" y1="180" x2="216" y2="230" stroke="#252525" strokeWidth="4" />
                <line x1="296" y1="180" x2="296" y2="230" stroke="#252525" strokeWidth="4" />
              </>
            ) : (
              <>
                <rect x="80" y="144" width="240" height="14" rx="3" fill={woodTone} />
                <rect x="96" y="188" width="208" height="10" rx="2" fill={woodTone} opacity="0.85" />
                <rect x="92" y="158" width="12" height="72" fill={woodTone} />
                <rect x="296" y="158" width="12" height="72" fill={woodTone} />
              </>
            )}
          </g>
        )}

        {/* STORAGE FURNITURE */}
        {(variant === 'sideboard' || variant === 'shoe-cabinet' || variant === 'bookshelf') && (
          <g>
            {variant === 'bookshelf' ? (
              <>
                <rect x="124" y="48" width="152" height="184" rx="3" fill="none" stroke={woodTone} strokeWidth="6" />
                <line x1="126" y1="88" x2="274" y2="88" stroke={woodTone} strokeWidth="5" />
                <line x1="126" y1="128" x2="274" y2="128" stroke={woodTone} strokeWidth="5" />
                <line x1="126" y1="168" x2="274" y2="168" stroke={woodTone} strokeWidth="5" />
                <rect x="128" y="170" width="144" height="60" fill={woodTone} />
                <circle cx="192" cy="196" r="3" fill={brass} />
                <circle cx="208" cy="196" r="3" fill={brass} />
              </>
            ) : (
              <>
                <rect
                  x="76"
                  y={variant === 'shoe-cabinet' ? 142 : 118}
                  width="248"
                  height={variant === 'shoe-cabinet' ? 66 : 84}
                  rx="4"
                  fill={woodTone}
                />
                {variant === 'shoe-cabinet' && (
                  <rect x="78" y="128" width="244" height="14" rx="5" fill={fabricTone} stroke={woodTone} strokeWidth="1.5" />
                )}
                <rect x="86" y={variant === 'shoe-cabinet' ? 150 : 126} width="72" height={variant === 'shoe-cabinet' ? 50 : 68} fill="rgba(248,245,239,0.12)" stroke={brass} strokeWidth="1" />
                <rect x="164" y={variant === 'shoe-cabinet' ? 150 : 126} width="72" height={variant === 'shoe-cabinet' ? 50 : 68} fill="rgba(248,245,239,0.12)" stroke={brass} strokeWidth="1" />
                <rect x="242" y={variant === 'shoe-cabinet' ? 150 : 126} width="72" height={variant === 'shoe-cabinet' ? 50 : 68} fill="rgba(248,245,239,0.12)" stroke={brass} strokeWidth="1" />
                <rect x="88" y="202" width="10" height="30" fill={woodTone} />
                <rect x="302" y="202" width="10" height="30" fill={woodTone} />
              </>
            )}
          </g>
        )}

        {/* Dimension callout lines for blueprint view */}
        {blueprintMode && dimensions && (
          <g>
            <line x1="60" y1="252" x2="340" y2="252" stroke="#38271D" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="60" y1="246" x2="60" y2="258" stroke="#38271D" strokeWidth="1.2" />
            <line x1="340" y1="246" x2="340" y2="258" stroke="#38271D" strokeWidth="1.2" />
            <rect x="110" y="242" width="180" height="20" rx="2" fill="#F8F5EF" />
            <text
              x="200"
              y="256"
              textAnchor="middle"
              fill="#38271D"
              fontSize="10"
              fontFamily="Poppins, sans-serif"
              fontWeight="500"
            >
              {dimensions}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
