export default function Wordmark({ name }: { name: string }) {
  const [first, ...rest] = name.trim().split(/\s+/);
  return (
    <>
      <img className="logo-img" src="/brand-mark.svg" width={44} height={44} alt="" />
      <span dir="auto"><b>{first.toUpperCase()}</b>{rest.length > 0 && <small>{rest.join(" ").toUpperCase()}</small>}</span>
    </>
  );
}
