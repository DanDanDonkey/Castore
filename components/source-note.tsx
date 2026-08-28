export function SourceNote({
  source,
  asOf,
}: {
  source: string;
  asOf?: string;
}) {
  return (
    <p className="mt-3 font-mono text-xs text-grey-600">
      Source: {source}
      {asOf ? ` · as of ${asOf}` : null}
    </p>
  );
}
