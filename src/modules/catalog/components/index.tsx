import useGetAssets from '../apiCalls/useGetAssets';

const Catalog = () => {
  const { data, isPending, error } = useGetAssets();

  return (
    <>
      <h1 className="text-2xl font-semibold">Catalog</h1>
      {isPending && <p role="status">Loading products…</p>}
      {error && <p role="alert">{error.message}</p>}
      {data && <p>{data.pages[0].total.toLocaleString('en')} products</p>}
    </>
  );
};

export default Catalog;
