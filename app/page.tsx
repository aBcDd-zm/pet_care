import {
  CalendarCheck,
  Clock3,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  ShowerHead,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";

const serviceCards = [
  {
    icon: ShowerHead,
    title: "精致沐浴",
    copy: "温和清洁、耳眼护理、脚底修毛、指甲修剪和肛门腺基础处理。",
    label: "小型犬/猫",
    price: "¥98 起",
  },
  {
    icon: Scissors,
    title: "造型修剪",
    copy: "按脸型、毛质和季节设计轮廓，适合泰迪、比熊、雪纳瑞和长毛猫。",
    label: "含基础洗护",
    price: "¥198 起",
  },
  {
    icon: Leaf,
    title: "皮毛 SPA",
    copy: "针对干燥、浮毛、换季掉毛，搭配保湿浴液与低敏护毛素。",
    label: "护理加项",
    price: "¥68 起",
  },
  {
    icon: HeartHandshake,
    title: "幼宠适应",
    copy: "短时段、多安抚、低噪吹干，帮助首次洗护的幼宠建立好体验。",
    label: "3-6 月龄",
    price: "¥88 起",
  },
];

const dogPrices = [
  ["小型犬基础洗护", "约 60-90 分钟", "¥98 起"],
  ["中型犬基础洗护", "约 90-120 分钟", "¥158 起"],
  ["大型犬基础洗护", "约 120-180 分钟", "¥238 起"],
  ["全身造型修剪", "含洗护、造型和细节修整", "¥198 起"],
];

const catPrices = [
  ["短毛猫洗护", "低刺激浴液、低风力吹干", "¥168 起"],
  ["长毛猫洗护", "含基础开结和毛量梳理", "¥228 起"],
  ["局部修剪", "脚底、腹底、臀部卫生区", "¥58 起"],
  ["除浮毛护理", "换毛季深梳与护毛", "¥88 起"],
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="毛茸日记首页">
          <span className="brand-mark">毛</span>
          <span>毛茸日记宠物洗护</span>
        </a>
        <nav className="nav" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#process">流程</a>
          <a href="#pricing">价目</a>
          <a href="#booking">预约</a>
          <a className="btn btn-light" href="tel:021-66881234">
            <Phone aria-hidden="true" />
            021-6688 1234
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="毛茸日记宠物洗护">
          <div className="hero-slides" aria-hidden="true">
            <div className="hero-slide" />
            <div className="hero-slide" />
            <div className="hero-slide" />
          </div>
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles aria-hidden="true" />
              猫狗分区洗护 · 单宠单间吹干
            </div>
            <h1>毛茸日记宠物洗护</h1>
            <p className="hero-copy">
              为敏感、怕水、易打结的毛孩子准备的温柔洗护店。预约制接待，护理师全程记录状态，让每一次洗澡都更安心。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#booking">
                <CalendarCheck aria-hidden="true" />
                立即预约
              </a>
              <a className="btn btn-light" href="#services">
                <Scissors aria-hidden="true" />
                查看服务
              </a>
            </div>
            <div className="hero-stats" aria-label="门店亮点">
              <div>
                <strong>4.9</strong>
                <span>顾客评分</span>
              </div>
              <div>
                <strong>30min</strong>
                <span>到店健康初检</span>
              </div>
              <div>
                <strong>1:1</strong>
                <span>独立护理陪伴</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-head">
            <h2>把洗护做细，也把情绪照顾好</h2>
            <p>
              从基础清洁到造型修剪，每项服务都会根据品种、毛量、皮肤状态和性格调整水温、风力与护理节奏。
            </p>
          </div>
          <div className="services">
            {serviceCards.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div>
                    <Icon aria-hidden="true" />
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                  </div>
                  <div className="price">
                    <span>{service.label}</span>
                    <strong>{service.price}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="feature-band" id="process">
          <div className="feature-photo">
            <Image
              src="/assets/store-wash-area.png"
              alt="高端宠物洗护店专业洗护区"
              width={1672}
              height={941}
            />
          </div>
          <div className="process">
            <div className="section-head">
              <h2>到店后的每一步，都可被看见</h2>
              <p>
                门店采用预约制，减少宠物等待和交叉接触；护理结束后会同步照片、皮肤观察和居家护理建议。
              </p>
            </div>
            <div className="step">
              <div className="step-num">01</div>
              <div>
                <h3>健康初检</h3>
                <p>确认皮肤、耳道、牙龈、脚垫和情绪状态，提前避开不适区域。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <div>
                <h3>分区护理</h3>
                <p>猫犬独立区域，洗、护、吹、梳按宠物承受度分段完成。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <div>
                <h3>回访记录</h3>
                <p>建立洗护档案，记录常用浴液、敏感点、打结位置和下次护理时间。</p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="section-head">
            <h2>透明价目</h2>
            <p>
              最终价格会根据体型、毛量、打结程度和行为配合度确认，到店前可先发照片预估。
            </p>
          </div>
          <div className="pricing">
            <PriceMenu title="狗狗洗护" rows={dogPrices} />
            <PriceMenu title="猫咪洗护" rows={catPrices} />
          </div>
        </section>

        <section className="gallery" aria-label="门店环境">
          <div className="section-head">
            <h2>干净、安静、没有催促感</h2>
            <p>
              护理区每日消毒，毛巾独立清洗烘干，工具按宠物分组使用，减少气味和噪声压力。
            </p>
          </div>
          <div className="gallery-grid">
            <Image
              src="/assets/store-reception.png"
              alt="高端宠物洗护店接待与等候区"
              width={1672}
              height={941}
            />
            <Image
              src="/assets/store-wash-area.png"
              alt="高端宠物洗护店专业洗护区"
              width={1672}
              height={941}
            />
            <Image
              src="/assets/store-vip-room.png"
              alt="高端宠物洗护店美容造型与 VIP 护理包间"
              width={1672}
              height={941}
            />
          </div>
        </section>

        <section id="booking" className="booking">
          <div className="contact-panel">
            <div className="section-head">
              <h2>预约到店</h2>
              <p>
                建议提前一天预约，怕生或有皮肤问题的宠物可以备注情况，护理师会预留更安静的时段。
              </p>
            </div>
            <div className="contact-list">
              <div className="contact-item">
                <MapPin aria-hidden="true" />
                <div>
                  <strong>上海市黄浦区南京路 666 号</strong>
                  <span>南京路步行街附近，店铺入口在临街一层</span>
                </div>
              </div>
              <div className="contact-item">
                <Clock3 aria-hidden="true" />
                <div>
                  <strong>周二至周日 10:00-20:00</strong>
                  <span>周一店休，节假日另行通知</span>
                </div>
              </div>
              <div className="contact-item">
                <MessageCircle aria-hidden="true" />
                <div>
                  <strong>微信：furdiary-pet</strong>
                  <span>发送宠物照片可先估价</span>
                </div>
              </div>
            </div>
            <div
              className="mini-map"
              aria-label="毛茸日记宠物洗护位于上海市黄浦区南京路 666 号的可爱风格地图标记"
            >
              <Image
                src="/assets/nanjing-road-666-map.png"
                alt="AI 绘制的南京路 666 号宠物店地图标记，标出毛茸日记宠物洗护"
                width={1672}
                height={941}
              />
            </div>
          </div>

          <BookingForm />
        </section>
      </main>

      <footer>
        <span>© 2026 毛茸日记宠物洗护</span>
        <span>沪宠服务展示页面 · 预约后以门店确认为准</span>
      </footer>
    </>
  );
}

function PriceMenu({
  title,
  rows,
}: {
  title: string;
  rows: string[][];
}) {
  return (
    <div className="menu">
      <h3>{title}</h3>
      {rows.map(([name, detail, price]) => (
        <div className="menu-row" key={name}>
          <div>
            <strong>{name}</strong>
            <span>{detail}</span>
          </div>
          <strong>{price}</strong>
        </div>
      ))}
    </div>
  );
}
