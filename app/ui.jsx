export function Icon({ name }) {
  return (
    <svg aria-hidden="true">
      <use xlinkHref={`/assets/icons.svg#${name}`} />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#ana-sayfa" aria-label="ERN Data ana sayfa">
      <img src="/assets/logo.svg" alt="" width="40" height="40" />
      ERN<span>Data</span>
    </a>
  );
}
