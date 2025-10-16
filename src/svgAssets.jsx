
export default function SVG() {
    return
}

function LingkaranPutih({ style }) {
    return(
        <svg
    xmlns="http://www.w3.org/2000/svg"
    width={53}
    viewBox="0 0 39.75 39.75"
    height={53}
    className={style}
  >
    <defs>
      <clipPath id="a">
        <path d="M0 0h39.5v39.5H0Zm0 0" />
      </clipPath>
      <clipPath id="c">
        <path d="M0 0h39.5v39.5H0Zm0 0" />
      </clipPath>
      <clipPath id="d">
        <path d="M19.75 0C8.844 0 0 8.844 0 19.75 0 30.66 8.844 39.5 19.75 39.5c10.91 0 19.75-8.84 19.75-19.75C39.5 8.844 30.66 0 19.75 0m0 0" />
      </clipPath>
      <clipPath id="b">
        <path d="M0 0h40v40H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#a)">
      <g clipPath="url(#b)">
        <g clipPath="url(#c)">
          <g clipPath="url(#d)">
            <path
              fill="none"
              d="M19.75 0C8.844 0 0 8.844 0 19.75 0 30.66 8.844 39.5 19.75 39.5c10.91 0 19.75-8.84 19.75-19.75C39.5 8.844 30.66 0 19.75 0Zm0 0"
              stroke="#fff"
              strokeWidth={5.963}
            />
          </g>
        </g>
      </g>
    </g>
  </svg>
    )
}

function LingkaranBiruBesar({ style }) {
    return(
        <svg
    xmlns="http://www.w3.org/2000/svg"
    width={100}
    viewBox="0 0 190 190"
    height={100}
    className={style}
  >
    <defs>
      <clipPath id="a">
        <path d="M0 0h190v190H0Zm0 0" />
      </clipPath>
      <clipPath id="b">
        <path d="M95 0C42.535 0 0 42.535 0 95c0 52.469 42.535 95 95 95 52.469 0 95-42.531 95-95 0-52.465-42.531-95-95-95m0 0" />
      </clipPath>
    </defs>
    <g clipPath="url(#a)">
      <g clipPath="url(#b)">
        <path
          fill="none"
          d="M95 0C42.535 0 0 42.535 0 95c0 52.469 42.535 95 95 95 52.469 0 95-42.531 95-95 0-52.465-42.531-95-95-95Zm0 0"
          stroke="#4c98ff"
          strokeWidth={5.984}
        />
      </g>
    </g>
  </svg>
    )
}

function LingkaranBiruKecil({ style }) {
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width={81}
    viewBox="0 0 60.75 60.75"
    height={81}
    className={style}
  >
    <defs>
      <clipPath id="a">
        <path d="M0 0h60.5v60.5H0Zm0 0" />
      </clipPath>
      <clipPath id="c">
        <path d="M0 0h60.5v60.5H0Zm0 0" />
      </clipPath>
      <clipPath id="d">
        <path d="M30.25 0C13.543 0 0 13.543 0 30.25S13.543 60.5 30.25 60.5 60.5 46.957 60.5 30.25 46.957 0 30.25 0m0 0" />
      </clipPath>
      <clipPath id="b">
        <path d="M0 0h61v61H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#a)">
      <g clipPath="url(#b)">
        <g clipPath="url(#c)">
          <g clipPath="url(#d)">
            <path
              fill="none"
              d="M30.25 0C13.543 0 0 13.543 0 30.25S13.543 60.5 30.25 60.5 60.5 46.957 60.5 30.25 46.957 0 30.25 0Zm0 0"
              stroke="#4c98ff"
              strokeWidth={5.975}
            />
          </g>
        </g>
      </g>
    </g>
  </svg>
}

function LingkaranAbu({ style }) {
    return(
       <svg
    xmlns="http://www.w3.org/2000/svg"
    width={76}
    viewBox="0 0 56.88 57"
    height={76}
    className={style}
  >
    <defs>
      <clipPath id="a">
        <path d="M0 .059h56.762v56.879H0Zm0 0" />
      </clipPath>
      <clipPath id="c">
        <path d="M0 .059h56.762v56.879H0Zm0 0" />
      </clipPath>
      <clipPath id="d">
        <path d="M28.441.059C12.734.059 0 12.793 0 28.5s12.734 28.441 28.441 28.441S56.88 44.207 56.88 28.5 44.149.059 28.44.059m0 0" />
      </clipPath>
      <clipPath id="b">
        <path d="M0 0h57v57H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#a)">
      <g clipPath="url(#b)">
        <g clipPath="url(#c)">
          <g clipPath="url(#d)">
            <path
              fill="none"
              d="M28.441.059C12.734.059 0 12.793 0 28.5s12.734 28.441 28.441 28.441S56.88 44.207 56.88 28.5 44.149.059 28.44.059Zm0 0"
              stroke="#b4b4b4"
              strokeWidth={5.987}
            />
          </g>
        </g>
      </g>
    </g>
  </svg> 
    )
}

SVG.LingkaranPutih = LingkaranPutih;
SVG.LingkaranBiruBesar = LingkaranBiruBesar;
SVG.LingkaranBiruKecil = LingkaranBiruKecil;
SVG.LingkaranAbu = LingkaranAbu;