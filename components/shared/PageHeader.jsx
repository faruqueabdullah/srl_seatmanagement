
function PageHeader({ title, description, action }) {
  return (
    <div className="w-full flex justify-between py-5">
      <div>
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="font-semibold">{description}</p>
      </div>
      <div>{action}</div>
    </div>
  );
}

export default PageHeader;
