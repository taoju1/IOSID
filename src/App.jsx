import './App.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import tutorialVideo from '../videos/jc.mp4';

function HomePage() {
  return (
    <div className="page">
      <div className="app-shell">
        <header className="hero">
          <div className="hero-inner">
            <h1 className="hero-title">熊猫 iOS 服务中心</h1>
            <p className="hero-subtitle">
              2026 最新美区 ID 分享 · Shadowrocket 独享账号 · 优质资源导航
            </p>
          </div>
        </header>

        <main className="content">
          <section className="cards-section">
            <div className="card">
              <div className="card-icon card-icon-apple">🍎</div>
              <h2 className="card-title">苹果共享 ID</h2>
              <p className="card-desc">
                提供稳定的美区 Apple ID 共享服务。支持 美区 ID、App 账户，
                适用于 TikTok / ChatGPT / Spotify 等常用服务，支持专人维护与异常申诉。
              </p>
              <button
                className="primary-button"
                type="button"
                onClick={() => window.open('/id', '_blank')}
              >
                立即获取免费账号
              </button>
            </div>

            <div className="card">
              <div className="card-icon card-icon-rocket">🚀</div>
              <h2 className="card-title">熊猫杂货铺</h2>
              <p className="card-desc">
                精选常用 功能账号，提供 独享美区 ID、Shadowrocket（小火箭）账号、
                Quantumult X（圈 X）、Loon 账号等，价格透明，支持续费与售后。
              </p>
              <button className="primary-button" type="button">
                前往仓库精选购
              </button>
            </div>
          </section>

          <section className="community-section">
            <div className="community-header">
              <h2>加入售后社区</h2>
              <p>
                通过售后社区可获取 账号使用教程、最新使用政策、售后公告等信息。
                新用户可免费进群，享受使用答疑与问题反馈。
              </p>
            </div>
            <div className="community-actions">
              <button className="secondary-button" type="button">
                QQ 交流群
              </button>
              <button className="secondary-button" type="button">
                联系 QQ 客服
              </button>
            </div>
          </section>

          <section className="faq-section">
            <h2 className="faq-title">常见问题与使用教程（FAQ）</h2>

            <div className="faq-item">
              <h3 className="faq-question">为什么需要美区 Apple ID？</h3>
              <p className="faq-answer">
                很多应用（如 TikTok、ChatGPT、Spotify、YouTube、Shadowrocket 等）
                仅在美区或其他海外 App Store 上架。通过美区 ID 你可以访问更多应用和服务。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">购买的 Shadowrocket / 小火箭 是永久的吗？</h3>
              <p className="faq-answer">
                Shadowrocket 等软件为一次性买断制，购买成功后可一直使用。
                如果更换设备，只要使用同一 Apple ID 再次登录，即可免费重新下载。
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">使用共享账号的安全说明</h3>
              <p className="faq-answer">
                共用 iCloud 账号主要用于 App Store 下载，不建议在 iCloud 登录中存储个人隐私数据。
                使用完成后可在设备上退出登录，避免账号冲突和隐私风险。
              </p>
            </div>

            <p className="footer-note">© 2026 iOSid 部落 | 非官方 Apple 服务网站</p>
          </section>
        </main>
      </div>
    </div>
  );
}

const ID_TYPES = ['火箭ID', '小火箭', '美国', '台湾', '香港', '日本', '韩国', '全部'];

const STORAGE_KEY = 'iosid_cards';

const DEFAULT_ID_CARDS = [
  {
    id: 'rocket-d03-1',
    title: '小火箭ID03',
    region: '美国',
    types: ['火箭ID', '小火箭', '美国'],
    account: 'andrewtheodoretul02@icloud.com',
    password: '2131231',
    status: '正常',
    lastChecked: '2026-02-27 23:02:08',
  },
  {
    id: 'rocket-d02-2',
    title: '小火箭ID02',
    region: '美国',
    types: ['火箭ID', '小火箭', '美国'],
    account: 'jackntliam98@icloud.com',
    password: '312313131',
    status: '正常',
    lastChecked: '2026-02-27 23:02:06',
  },
  {
    id: 'rocket-taiwan-1',
    title: '台湾',
    region: '台湾',
    types: ['台湾'],
    account: 'andrewtheodoretul02@icloud.com',
    password: '••••••••',
    status: '正常',
    lastChecked: '2026-02-27 23:02:08',
  },
  {
    id: 'rocket-korea-1',
    title: '韩国',
    region: '韩国',
    types: ['韩国'],
    account: 'jackntliam98@icloud.com',
    password: '••••••••',
    status: '正常',
    lastChecked: '2026-02-27 23:02:06',
  },
];

function loadIdCards() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return DEFAULT_ID_CARDS;
}

function saveIdCards(cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function loadContact() {
  try {
    const raw = localStorage.getItem('iosid_contact');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        qqGroup: parsed.qqGroup || '',
        qq: parsed.qq || '',
        wechat: parsed.wechat || '',
      };
    }
  } catch (_) {}
  return { qqGroup: '', qq: '', wechat: '' };
}

const ID_FAQ_ITEMS = [
  {
    id: 'login-failed',
    question: '登录失败，应该怎么办？',
    answer:
      '可尝试切换网络环境（如 Wi-Fi 与蜂窝数据），关闭 App Store 并重新打开，再次登录尝试，或稍候几分钟。',
  },
  {
    id: 'device-config',
    question: '应该如何配置共享账号登录设备信息？',
    answer:
      '建议按照官方文档进行配置，确保所有参数设置正确，避免因配置问题导致的连接失败。',
  },
  {
    id: 'where-use',
    question: '可以在任何设备中使用共享账号登录吗？',
    answer:
      '仅支持在 iOS 设备的 App Store 中使用，请勿在其他设备或服务中使用。',
  },
  {
    id: 'app-download',
    question: 'App 无法正常下载或无法正常启动？',
    answer:
      '请检查网络连接是否正常，也可能是账号地区或权限问题，建议更换其他账号尝试。',
  },
  {
    id: 'shadowrocket-issue',
    question: '怎样避免无法正常使用的情况（Shadowrocket）？',
    answer:
      '若搜索不到小火箭，可能是当前账号不支持，建议更换其他账号，或前往我们的账号商城选择独享或租赁账号获取完整支持。',
  },
];

function IdPage() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const dateText = `${year}/${month}/${day}`;

  const [idCards] = useState(() => loadIdCards());
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState('');
  const [tutorialVideoUrl, setTutorialVideoUrl] = useState(tutorialVideo);
  const [openFaqId, setOpenFaqId] = useState(null);
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [contact] = useState(() => loadContact());
  const tutorialSectionRef = useRef(null);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();

    return idCards.filter((card) => {
      const matchType =
        !activeType || activeType === '全部' || card.types.includes(activeType);

      if (!q) return matchType;

      const haystack = (
        card.title +
        card.region +
        card.account +
        card.types.join(' ')
      ).toLowerCase();

      return matchType && haystack.includes(q);
    });
  }, [query, activeType]);

  useEffect(() => {
    const fromConfig = window.__IOSID_CONFIG__?.tutorialVideoUrl;
    if (typeof fromConfig === 'string' && fromConfig.trim()) {
      setTutorialVideoUrl(fromConfig.trim());
    }
  }, []);

  const handleCopy = (event) => {
    if (!event || !event.currentTarget) return;

    const row = event.currentTarget.closest('.id-field-row');
    const valueEl = row?.querySelector('.id-field-value');
    const text = valueEl?.textContent?.trim();
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setShowCopyModal(true);
        })
        .catch(() => {
          window.prompt('复制失败，请手动复制：', text);
        });
    } else {
      window.prompt('请手动复制下面的内容：', text);
    }
  };

  return (
    <div className="id-page">
      <div className="id-main">
        <header className="id-hero">
          <h1 className="id-title">
            2026 熊猫美区共享 ID 专区 - 每日免费更新 - {dateText}
          </h1>
          <div className="id-cta-row">
            <button type="button" className="id-cta-primary" onClick={() => setShowBuyModal(true)}>
              <span className="id-cta-icon">🛒</span>
              <span>点击购买全球苹果独享ID</span>
              <span className="id-cta-check">✔</span>
            </button>
            <button
              type="button"
              className="id-cta-secondary"
              onClick={() =>
                tutorialSectionRef.current?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              <span className="id-cta-play">▶</span>
              <span>点击观看视频教程 / 滑动至下方观看</span>
            </button>
          </div>
        </header>

        <div className="id-alert">
          <span className="id-alert-label">免责声明：</span>
          <span className="id-alert-text">
            本站提供 ID 仅供测试体验之用，不承担由此带来的任何问题责任，您须自行判断其中风险因素。禁止用于非法用途！
          </span>
        </div>

        <section className="id-pay-section">
          <div className="id-notice-icon">⚠</div>
          <div className="id-notice-body">
            <h3 className="id-notice-title">注意事项：</h3>
            <ul className="id-notice-list">
              <li>请登录过程中不要开启双重认证！以避免受到信息困扰！</li>
              <li>只能从 App Store 中登录用于下载 App，完成后立刻退出！</li>
              <li>切记不要在设置里登录 iCloud，以避免隐私外泄和设备被锁。</li>
              <li>
                可联系网站客服处理解锁问题，也可以刷新查询最新密钥解锁。
              </li>
            </ul>
          </div>
        </section>

        <section className="id-search-section">
          <div className="id-search-bar">
            <input
              type="text"
              className="id-search-input"
              placeholder="搜索地区或类型，如：美国、台湾、火箭ID、小火箭"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                }
              }}
            />
          </div>

          <div className="id-tag-list">
            {ID_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`id-tag ${activeType === type ? 'id-tag--active' : ''}`}
                onClick={() =>
                  setActiveType((prev) => (prev === type ? '' : type))
                }
              >
                {type}
              </button>
            ))}
          </div>

          <div className="id-card-grid">
            {filteredCards.length === 0 ? (
              <p className="id-empty-text">暂无相关结果，请尝试其他关键词。</p>
            ) : (
              filteredCards.map((card, index) => (
                <article key={card.id} className="id-card">
                  <header className="id-card-header">
                    <div>
                      <div className="id-card-title-row">
                        <h3 className="id-card-title">{card.title} #{index + 1}</h3>
                        <span className="id-region-pill">{card.region}</span>
                      </div>
                    </div>
                  </header>

                  <div className="id-card-body">
                    <div className="id-field-row">
                      <span className="id-field-label">账号</span>
                      <span className="id-field-value">{card.account}</span>
                      <button
                        type="button"
                        className="id-copy-button"
                        onClick={handleCopy}
                      >
                        复制
                      </button>
                    </div>

                    <div className="id-field-row">
                      <span className="id-field-label">密码</span>
                      <span className="id-field-value id-field-value--masked">{card.password}</span>
                      <button
                        type="button"
                        className="id-copy-button"
                        onClick={handleCopy}
                      >
                        复制
                      </button>
                    </div>

                    <div className="id-status-row">
                      <span className="id-status-dot" />
                      <span className="id-status-text">
                        {card.status} ｜ 最后检测：{card.lastChecked}
                      </span>
                    </div>

                    <div className="id-card-actions">
                      <button
                        type="button"
                        className="id-buy-button"
                        onClick={() => setShowBuyModal(true)}
                      >
                        <span className="id-cta-icon">🛒</span>
                        <span>点击购买全球苹果独享ID</span>
                        <span className="id-cta-check">✔</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          <div className="id-warning-row">
            <button className="warning-button" type="button">
              <span className="warning-button-icon">🚫</span>
              <span>严格按照教程登录，不看可能会被坏人锁机</span>
            </button>
          </div>

          <section
            className="id-tutorial-section"
            ref={tutorialSectionRef}
          >
            <h2 className="id-tutorial-title">Apple ID 登录教程</h2>
            <p className="id-tutorial-subtitle">
              建议先观看下方视频，了解正确登录方法，避免锁机。
            </p>

            <div className="id-video-wrapper">
              {tutorialVideoUrl ? (
                <video
                  className="id-video-player"
                  controls
                  width={480}
                  height={270}
                  playsInline
                >
                  <source src={tutorialVideoUrl} type="video/mp4" />
                  您的浏览器不支持视频播放，请复制链接在浏览器中打开：
                  {tutorialVideoUrl}
                </video>
              ) : (
                <div className="id-video-placeholder">
                  教程视频加载中，请稍后再试或联系客服。
                </div>
              )}
            </div>

            <ol className="id-tutorial-steps">
              <li>
                在您的 iPhone 或 iPad 上打开「App Store」，点击右上角头像登录，先清空之前登录的账户。
              </li>
              <li>
                输入共享账号 Apple ID 和对应的密码，然后点击「登录」。若弹窗询问，请选择「其他选项」 → 「不升级」。
              </li>
              <li>
                仅在「App Store」中使用该账号下载或更新 App，完成后请退出账号，避免影响您自己的 iCloud 和设备安全。
              </li>
            </ol>

            <div className="id-tutorial-image-wrapper">
              <img
                src="../videos/jc.jpg"
                alt="Apple ID 登录步骤图示"
                className="id-tutorial-image"
              />
            </div>

            <ol className="id-tutorial-steps" start={4}>
              <li>成功登录后，搜索您需要的应用。</li>
              <li>应用安装完成后，可返回软件内部进行配置。</li>
            </ol>
          </section>

          <section className="id-faq-section">
            <div className="id-faq-header">
              <span className="id-faq-icon">❓</span>
              <h2 className="id-faq-title">常见问题解答（FAQ）</h2>
            </div>

            <div className="id-faq-list">
              {ID_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`id-faq-item ${isOpen ? 'id-faq-item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="id-faq-question-row"
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                      }
                    >
                      <span className="id-faq-question-text">{item.question}</span>
                      <span
                        className={`id-faq-arrow ${
                          isOpen ? 'id-faq-arrow--open' : ''
                        }`}
                      >
                        ▴
                      </span>
                    </button>
                    {isOpen && (
                      <div className="id-faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </section>

        {showBuyModal && (
          <div className="id-modal-backdrop" onClick={() => setShowBuyModal(false)}>
            <div className="id-buy-modal" onClick={(e) => e.stopPropagation()}>
              <h2 className="id-buy-modal-title">购买苹果独享ID</h2>
              <div className="id-buy-modal-content">
                <div className="id-buy-modal-row">
                  <span className="id-buy-modal-label">联系微信</span>
                  <span className="id-buy-modal-value">{contact.wechat || '未设置'}</span>
                </div>
                <div className="id-buy-modal-row">
                  <span className="id-buy-modal-label">QQ</span>
                  <span className="id-buy-modal-value">{contact.qq || '未设置'}</span>
                </div>
                <div className="id-buy-modal-row">
                  <span className="id-buy-modal-label">QQ群</span>
                  <span className="id-buy-modal-value">{contact.qqGroup || '未设置'}</span>
                </div>
              </div>
              <button
                type="button"
                className="id-buy-modal-btn"
                onClick={() => setShowBuyModal(false)}
              >
                确定
              </button>
            </div>
          </div>
        )}

        {showCopyModal && (
          <div className="id-modal-backdrop">
            <div className="id-modal" role="dialog" aria-modal="true">
              <div className="id-modal-icon">
                <span>✔</span>
              </div>
              <h2 className="id-modal-title">账号密码复制成功</h2>
              <p className="id-modal-text">
                现在请前往 App Store 顶部头像处登录共享账号，切勿在系统设置中登录。
                仅用于下载或更新应用，完成后请及时退出账号，保护您自己的 Apple ID 安全。
              </p>
              <div className="id-modal-actions">
                <button
                  type="button"
                  className="id-modal-primary"
                  onClick={() => {
                    const url = window.__IOSID_CONFIG__?.supportGroupUrl;
                    if (typeof url === 'string' && url.trim()) {
                      window.open(url, '_blank');
                    }
                    setShowCopyModal(false);
                  }}
                >
                  加群售后
                </button>
                <button
                  type="button"
                  className="id-modal-secondary"
                  onClick={() => setShowCopyModal(false)}
                >
                  确定
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const ADMIN_USER = 'xiongmao';
const ADMIN_PASS = 'xiongmao666';

const CONTACT_STORAGE_KEY = 'iosid_contact';

const ADMIN_REGION_OPTIONS = [
  '美国', '韩国', '台湾', '日本', '新加坡', '英国',
  '马来西亚', '泰国', '香港', '俄罗斯', '中国大陆',
];

const ADMIN_TYPE_OPTIONS = [
  '小火箭', '美国', '韩国', '台湾', '日本', '新加坡', '英国',
  '马来西亚', '泰国', '香港', '俄罗斯', '中国大陆',
];

function AdminLogin({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem('admin_auth', '1');
      onSuccess();
    } else {
      setError('账号或密码错误');
    }
  };

  return (
    <div className="admin-page admin-login">
      <div className="admin-login-card">
        <h1 className="admin-login-title">后台管理登录</h1>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="admin-field">
            <label>账号</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="admin-field">
            <label>密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          {error && <p className="admin-error">{error}</p>}
          <button type="submit" className="admin-login-btn">登录</button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }) {
  const [cards, setCards] = useState(() => loadIdCards());
  const [deleteConfirmCard, setDeleteConfirmCard] = useState(null);
  const [contact, setContact] = useState({
    qqGroup: '',
    qq: '',
    wechat: '',
  });
  const [savedContact, setSavedContact] = useState(null);
  const [showContactSuccess, setShowContactSuccess] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setSavedContact({
          qqGroup: parsed.qqGroup || '',
          qq: parsed.qq || '',
          wechat: parsed.wechat || '',
        });
      }
    } catch (_) {}
  }, []);
  const [form, setForm] = useState({
    title: '',
    region: '美国',
    types: ['小火箭', '美国'],
    account: '',
    password: '',
    status: '正常',
    lastChecked: new Date().toISOString().slice(0, 19).replace('T', ' '),
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const types = Array.isArray(form.types) ? form.types : [];
    if (!form.title.trim() || !form.account.trim() || !form.password.trim()) {
      return;
    }
    const newCard = {
      id: 'card-' + Date.now(),
      title: form.title.trim(),
      region: form.region.trim() || '美国',
      types: types.length ? types : ['美国'],
      account: form.account.trim(),
      password: form.password.trim(),
      status: form.status.trim() || '正常',
      lastChecked: form.lastChecked.trim() || new Date().toISOString().slice(0, 19).replace('T', ' '),
    };
    const next = [...cards, newCard];
    saveIdCards(next);
    setCards(next);
    setForm({
      title: '',
      region: '美国',
      types: ['小火箭', '美国'],
      account: '',
      password: '',
      status: '正常',
      lastChecked: new Date().toISOString().slice(0, 19).replace('T', ' '),
    });
  };

  const handleDeleteClick = (card) => {
    setDeleteConfirmCard(card);
  };

  const handleDeleteConfirm = () => {
    if (!deleteConfirmCard) return;
    const next = cards.filter((c) => c.id !== deleteConfirmCard.id);
    saveIdCards(next);
    setCards(next);
    setDeleteConfirmCard(null);
  };

  const handleContactSave = (e) => {
    e.preventDefault();
    const cleaned = {
      qqGroup: contact.qqGroup.trim(),
      qq: contact.qq.trim(),
      wechat: contact.wechat.trim(),
    };
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(cleaned));
    setSavedContact(cleaned);
    setShowContactSuccess(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    onLogout();
  };

  return (
    <div className="admin-page admin-dashboard">
      <header className="admin-header">
        <h1>ID 卡片管理</h1>
        <button type="button" className="admin-logout-btn" onClick={handleLogout}>
          退出登录
        </button>
      </header>
      <main className="admin-main">
        <section className="admin-form-section">
          <h2>添加 ID 卡片</h2>
          <form className="admin-form" onSubmit={handleAdd}>
            <div className="admin-form-row">
              <div className="admin-field">
                <label>标题 (title)</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="如：小火箭ID03"
                />
              </div>
              <div className="admin-field">
                <label>地区 (region)</label>
                <select
                  value={form.region}
                  onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))}
                >
                  {ADMIN_REGION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="admin-field">
              <label>类型 (types，可多选)</label>
              <div className="admin-type-options">
                {ADMIN_TYPE_OPTIONS.map((opt) => (
                  <label key={opt} className="admin-type-check">
                    <input
                      type="checkbox"
                      checked={form.types.includes(opt)}
                      onChange={() => {
                        setForm((f) => ({
                          ...f,
                          types: f.types.includes(opt)
                            ? f.types.filter((t) => t !== opt)
                            : [...f.types, opt],
                        }));
                      }}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="admin-form-row">
              <div className="admin-field">
                <label>账号 (account)</label>
                <input
                  value={form.account}
                  onChange={(e) => setForm((f) => ({ ...f, account: e.target.value }))}
                  placeholder="xxx@icloud.com"
                />
              </div>
              <div className="admin-field">
                <label>密码 (password)</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="密码"
                />
              </div>
            </div>
            <div className="admin-form-row">
              <div className="admin-field">
                <label>状态 (status)</label>
                <input
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  placeholder="正常"
                />
              </div>
              <div className="admin-field">
                <label>最后检测 (lastChecked)</label>
                <input
                  value={form.lastChecked}
                  onChange={(e) => setForm((f) => ({ ...f, lastChecked: e.target.value }))}
                  placeholder="2026-02-27 23:02:08"
                />
              </div>
            </div>
            <button type="submit" className="admin-submit-btn">添加卡片</button>
          </form>
        </section>
        <section className="admin-list-section">
          <h2>当前卡片列表（共 {cards.length} 条）</h2>
          <div className="admin-card-list">
            {cards.map((card) => (
              <div key={card.id} className="admin-card-item">
                <span className="admin-card-title">{card.title}</span>
                <span className="admin-card-region">{card.region}</span>
                <span className="admin-card-account">{card.account}</span>
                <button
                  type="button"
                  className="admin-card-delete"
                  onClick={() => handleDeleteClick(card)}
                >
                  删除
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-form-section">
          <h2>联系方式设置</h2>
          <form className="admin-form" onSubmit={handleContactSave}>
            <div className="admin-field">
              <label>QQ群</label>
              <input
                value={contact.qqGroup}
                onChange={(e) =>
                  setContact((c) => ({ ...c, qqGroup: e.target.value }))
                }
                placeholder="例如：XXXX交流群 或 群号"
              />
            </div>
            <div className="admin-field">
              <label>QQ</label>
              <input
                value={contact.qq}
                onChange={(e) =>
                  setContact((c) => ({ ...c, qq: e.target.value }))
                }
                placeholder="例如：123456789"
              />
            </div>
            <div className="admin-field">
              <label>微信</label>
              <input
                value={contact.wechat}
                onChange={(e) =>
                  setContact((c) => ({ ...c, wechat: e.target.value }))
                }
                placeholder="例如：wechat-id"
              />
            </div>
            <button type="submit" className="admin-submit-btn">
              保存联系方式
            </button>
          </form>
          <div className="admin-contact-display">
            <h3 className="admin-contact-display-title">当前联系方式</h3>
            <dl className="admin-contact-list">
              <dt>QQ群</dt>
              <dd>{savedContact ? (savedContact.qqGroup || '未设置') : '—'}</dd>
              <dt>QQ</dt>
              <dd>{savedContact ? (savedContact.qq || '未设置') : '—'}</dd>
              <dt>微信</dt>
              <dd>{savedContact ? (savedContact.wechat || '未设置') : '—'}</dd>
            </dl>
          </div>
        </section>
      </main>

      {deleteConfirmCard && (
        <div className="admin-delete-overlay" onClick={() => setDeleteConfirmCard(null)}>
          <div className="admin-delete-modal" onClick={(e) => e.stopPropagation()}>
            <p className="admin-delete-text">是否删除该卡片？</p>
            <p className="admin-delete-sub">{deleteConfirmCard.title} · {deleteConfirmCard.region}</p>
            <div className="admin-delete-actions">
              <button type="button" className="admin-delete-cancel" onClick={() => setDeleteConfirmCard(null)}>
                取消
              </button>
              <button type="button" className="admin-delete-ok" onClick={handleDeleteConfirm}>
                确定删除
              </button>
            </div>
          </div>
        </div>
      )}

      {showContactSuccess && (
        <div className="admin-delete-overlay" onClick={() => setShowContactSuccess(false)}>
          <div className="admin-success-modal" onClick={(e) => e.stopPropagation()}>
            <p className="admin-success-text">保存成功</p>
            <button
              type="button"
              className="admin-delete-cancel"
              onClick={() => setShowContactSuccess(false)}
            >
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem('admin_auth') === '1');
  if (!isLoggedIn) {
    return <AdminLogin onSuccess={() => setIsLoggedIn(true)} />;
  }
  return <AdminDashboard onLogout={() => setIsLoggedIn(false)} />;
}

function App() {
  const path = window.location.pathname;
  if (path.startsWith('/admin')) {
    return <AdminPage />;
  }
  if (path.startsWith('/id')) {
    return <IdPage />;
  }
  return <HomePage />;
}

export default App;
