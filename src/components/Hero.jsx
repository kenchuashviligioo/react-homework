import Content from "./Main/content/Content";
import Form from "./Main/Form/Form";

export default function Hero() {
  return (
    <>
      <div className="bg-[#E7816B] px-23.75 mx-41.25 rounded-[15px] flex">
        <div className="w-111.25 flex flex-col gap-8">
          <Content />
        </div>
        <div className="flex al">
          <Form />
        </div>
      </div>
    </>
  );
}
