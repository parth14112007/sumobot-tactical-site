import React from 'react';

const Gallery = () => {
  return (
    <section className="py-xl" id="gallery">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="mb-xl">
          <h2 className="font-h2 text-h2 text-on-surface">FIELD RECON</h2>
          <div className="w-20 h-1 bg-primary mt-sm"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div className="aspect-square bg-surface-container-high border border-outline-variant/30 relative overflow-hidden group">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" 
              alt="Close-up technical shot of a robot's internal wiring and circuitry." 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHr4qINQDXC3CZjdnUD7mfznW-DAylCoZik7-LYsnZkbsc4JADiuqwfVcZQryEBbeS5FNGiocQa4RQ5QSkk78x4D3Mcyji6RtckksuWsrvsBEvVQUpdRl3LkXS5_QZVsYXxV95FWf3GiXbXigpiPmZgARaXimXzDdrO-t8AzyKlzRVRcSEm1Zn4qVZYNZfjornTTdONzjWgvCwPMSFlI2E9kdwfoYhd-kT0lLZO7iqjBZTaV-JzgCNfUO012ca7bB0Tqx7HHPVrNQ"
            />
            <div className="absolute bottom-0 left-0 right-0 p-md bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
              <p className="font-label-caps text-label-caps text-primary">CHASSIS_INT_01</p>
            </div>
          </div>
          <div className="aspect-square bg-surface-container-high border border-outline-variant/30 relative overflow-hidden group">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" 
              alt="A wide-angle perspective of a robotics lab at night." 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_wp5Ljxx1uMFzy0ZyqTjsGHymZWRGI7xRTnNQzeMnChTvW6BxnfpvzkDl8tt3dps6UbSTXZVoobTWmEILTGzKqB1TxY1bDsDbiUGRzp0H00LS2TweockqcVm_8-iShWcYjVrT0O7FPKtLg8uPRhg-H9CXqksOgilI62mR8EuxQlpwG5A_Laq6bJbxmDkhj5CLPY9lGKG0DeA6XrT5Y13BV4CTvV89lDZinbT8mMEYw9O0z-PaFSgzYpyeV3YDyXxySfjJ8_FHkmI"
            />
            <div className="absolute bottom-0 left-0 right-0 p-md bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
              <p className="font-label-caps text-label-caps text-primary">LAB_STATION_4</p>
            </div>
          </div>
          <div className="aspect-square bg-surface-container-high border border-outline-variant/30 relative overflow-hidden group">
            <img 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" 
              alt="A cinematic action shot of two small robots competing in a circular dark ring." 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBubLt30ws5KXTcKriOMr3KNAbubX1TxS98vSL4SmfAKNSybuspRuQB6QIxSV0-OmLriF0P3vAffxz9lmJMFQuUK8fsuRgKh99UwoelWWVYA8H3zSExzF-esSDKgkqz4TD-kncqvkcy6tt6pvNbPp6hZCDqQZ_6nMKMs9mGCqrFsRcOZoeGdgsFws0nJv1ykkQcPgy_rMFa0eSSsZT40-TErn6b5KhjHe8DZZFxLCDeyFRYLXG_0yRELivW7LwCYZfgsMKUj_T8eXU"
            />
            <div className="absolute bottom-0 left-0 right-0 p-md bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
              <p className="font-label-caps text-label-caps text-primary">ARENA_TEST_X</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
