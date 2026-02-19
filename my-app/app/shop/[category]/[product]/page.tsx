export default function ProductPage({
  params,
}: {
  params: { category: string; product: string };
}) {
  return (
    <h1>
      {params.category} - {params.product}
    </h1>
  );
}
