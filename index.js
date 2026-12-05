// 应用图标：内联 PNG（iOS 的 apple-touch-icon 不支持 SVG，用 SVG 会导致主屏图标空白）
const ICON_512 = "data:image/png;base64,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";
const ICON_192 = "data:image/png;base64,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";

export default {
    async fetch(request, env) {
      const url = new URL(request.url);
      const path = url.pathname;
      const method = request.method;
  
      // --- 安全响应头 ---
      const securityHeaders = {
        'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com;",
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      };
  
      if (method === 'OPTIONS') {
        return new Response(null, { headers: securityHeaders });
      }
  
      try {
        // 路由守卫（含滑动续期检查）
        let renewCookie = null;
        if (path !== '/login' && !path.startsWith('/api/auth') && path !== '/manifest.json' && path !== '/sw.js') {
          const authResult = await checkAuthentication(request, env);
          if (!authResult.ok) {
            // API 请求：返回 401 JSON。
            // 旧版本统一返回「302 + 登录页 HTML」，前端 fetch 会自动跟随跳转，
            // 拿到 HTML 后 res.json() 直接抛异常，会话过期时表现成「莫名其妙的报错」。
            if (path.startsWith('/api/')) {
              return new Response(JSON.stringify({ error: 'Unauthorized' }), {
                status: 401,
                headers: { 'Content-Type': 'application/json', ...securityHeaders },
              });
            }
            // 页面请求：标准 302 跳转到登录页（旧版本缺 Location 头，浏览器只能原地渲染 body）
            return new Response(null, {
              status: 302,
              headers: { 'Location': '/login', ...securityHeaders },
            });
          }
          renewCookie = authResult.renewCookie;
        }
  
        // 首页 HTML
        if (path === '/') {
          const headers = new Headers({ 'Content-Type': 'text/html', ...securityHeaders });
          if (renewCookie) headers.set('Set-Cookie', renewCookie);
          return new Response(getHTML(), { headers });
        }
  
        // API 路由
        if (path.startsWith('/api/')) {
          const response = await handleAPIRequest(request, env, path, method);
          Object.entries(securityHeaders).forEach(([key, value]) => {
            response.headers.set(key, value);
          });
          if (renewCookie && !response.headers.has('Set-Cookie')) {
            response.headers.set('Set-Cookie', renewCookie);
          }
          return response;
        }
  
        // PWA Manifest
        if (path === '/manifest.json') {
          return new Response(getManifest(), {
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
            },
          });
        }
  
        // Service Worker
        if (path === '/sw.js') {
          return new Response(getServiceWorker(), {
            headers: {
              'Content-Type': 'application/javascript',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
            },
          });
        }
  
        if (path === '/login') {
          const settings = await getSystemSettings(env);
          // 注册开关要在服务端渲染进登录页：关闭时不渲染注册入口，也不给「点击注册」的按钮
          const registrationOpen = await isRegistrationOpen(env);
          return new Response(getLoginPageHTML(settings, registrationOpen), {
            headers: { 'Content-Type': 'text/html', 'Cache-Control': 'no-store', ...securityHeaders },
          });
        }
  
        return new Response('Not Found', { status: 404 });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json', ...securityHeaders },
        });
      }
    },
  };
  
  // --- 安全辅助函数 ---
  
  // 1. 密码加盐哈希
  async function hashPassword(password, salt = null) {
    const enc = new TextEncoder();
    if (!salt) {
      salt = crypto.getRandomValues(new Uint8Array(16));
    } else {
      salt = Uint8Array.from(atob(salt), c => c.charCodeAt(0));
    }
    
    const keyMaterial = await crypto.subtle.importKey(
      "raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveBits", "deriveKey"]
    );
    
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: salt, iterations: 100000, hash: "SHA-256" },
      keyMaterial, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]
    );
    
    const exported = await crypto.subtle.exportKey("raw", key);
    
    const saltStr = btoa(String.fromCharCode(...salt));
    const hashStr = btoa(String.fromCharCode(...new Uint8Array(exported)));
    return { salt: saltStr, hash: hashStr };
  }
  
  // 2. 验证密码
  async function verifyPassword(inputPassword, storedSalt, storedHash) {
    const result = await hashPassword(inputPassword, storedSalt);
    return result.hash === storedHash;
  }
  
  // 3. 安全随机 Token
  function generateSecureToken() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }
  
  // 4. 输入清洗（仅用于用户名这类会拼进 KV key / 页面文本的标识符）
  function sanitize(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>"'/]/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '/': '&#x2F;'
    }[char]));
  }

  // 4.1 历史数据兼容
  // 旧版本在【写入时】就把账单文本做了 HTML 转义，库里存的是 &amp; 这类实体，
  // 导致导出、搜索、按分类聚合拿到的都是转义串。现在改为「存原文、渲染时转义」，
  // 读取时把旧实体还原一次，避免前端再次转义后显示成 &amp;amp;。
  const LEGACY_ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x2F;': '/' };

  function decodeLegacyEntities(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/&(amp|lt|gt|quot|#39|#x2F);/g, (m) => LEGACY_ENTITIES[m] || m);
  }

  // 4.2 金额精度
  // 全部用「分」做整数运算：0.1 + 0.2 !== 0.3，浮点累加几十笔后会出现
  // 0.30000000000000004 这类脏数字，直接显示到界面上很难看。
  function toCents(value) {
    const n = parseFloat(value);
    return Number.isFinite(n) ? Math.round(n * 100) : 0;
  }

  function fromCents(cents) {
    return Math.round(cents) / 100;
  }

  // 账单读取时统一做一次字段规范化（解码历史实体 + 金额转数字）
  function normalizeTransaction(t) {
    return {
      id: t.id,
      timestamp: t.timestamp,
      type: t.type === 'income' ? 'income' : 'expense',
      amount: fromCents(toCents(t.amount)),
      category: decodeLegacyEntities(t.category) || '未分类',
      description: decodeLegacyEntities(t.description),
      ...(t.updatedAt ? { updatedAt: t.updatedAt } : {})
    };
  }

  function jsonError(message, status) {
    return new Response(JSON.stringify({ error: message }), {
      status: status,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // ==========================================================================
  //  6. 系统设置（存 KV，由管理员在应用内「系统设置」页维护）
  //     Turnstile 的 Site Key / Secret Key 不再依赖 Cloudflare 环境变量，
  //     部署完直接进应用粘贴即可，Secret Key 只留在服务端，永不下发到浏览器。
  // ==========================================================================
  const SETTINGS_KEY = 'sys_settings';
  const ADMIN_KEY = 'sys_admin';

  function maskSecret(secret) {
    const s = String(secret || '');
    if (!s) return '';
    if (s.length <= 10) return '••••••••';
    return s.slice(0, 6) + '••••••••' + s.slice(-4);
  }

  async function getSystemSettings(env) {
    try {
      const raw = await env.ACCOUNTING_KV.get(SETTINGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* 读不到或解析失败都当作「未配置」 */ }
    return {};
  }

  async function saveSystemSettings(env, settings) {
    await env.ACCOUNTING_KV.put(SETTINGS_KEY, JSON.stringify(settings));
  }

  // 管理员：第一个注册的用户自动成为管理员。
  // 兼容旧数据：如果已有用户但还没有 sys_admin 记录，惰性把「最早注册的用户」补上，
  // 避免升级之后没人能进系统设置。
  async function getAdminUserId(env) {
    const kv = env.ACCOUNTING_KV;
    let adminId = await kv.get(ADMIN_KEY);
    if (adminId) return adminId;

    const listed = await kv.list({ prefix: 'u_', limit: 50 });
    let oldest = null;
    for (const entry of listed.keys) {
      const raw = await kv.get(entry.name);
      if (!raw) continue;
      try {
        const u = JSON.parse(raw);
        if (!u.userId) continue;
        if (!oldest || (u.createdAt || 0) < (oldest.createdAt || 0)) oldest = u;
      } catch (e) { /* 跳过损坏的记录 */ }
    }
    if (oldest) {
      await kv.put(ADMIN_KEY, oldest.userId);
      return oldest.userId;
    }
    return null;
  }

  async function isAdmin(env, userId) {
    const adminId = await getAdminUserId(env);
    return Boolean(adminId && adminId === userId);
  }

  // ==========================================================================
  //  6.1 注册开关（个人版专属）
  //      个人版是「一个人自己用」的场景，但部署在公网（*.workers.dev）上，
  //      任何人拿到地址都能自助注册账号。所以规则定为：
  //        · 库里还没有任何账号  → 开放（否则第一个人永远进不来）
  //        · 已经存在任意账号    → 注册【自动关闭】
  //        · 管理员在「系统设置」里显式打开 → 临时重新放开
  //      不需要初始化脚本，也不需要迁移历史数据，升级后立即生效。
  // ==========================================================================
  async function hasAnyUser(env) {
    try {
      // 优先读单键：第一个账号注册时会写入 sys_admin，单键 get 比 list 传播更快。
      // KV 的 list 存在最终一致性延迟，只靠 list 的话，第一个账号刚注册完的
      // 几十秒内窗口可能还开着，正好是最容易被抢注的时间段。
      if (await env.ACCOUNTING_KV.get(ADMIN_KEY)) return true;
      const listed = await env.ACCOUNTING_KV.list({ prefix: 'u_', limit: 1 });
      return listed.keys.length > 0;
    } catch (e) {
      return false; // 读不到就当作「还没有账号」，保证冷启动时第一个人能注册
    }
  }

  async function isRegistrationOpen(env) {
    if (!(await hasAnyUser(env))) return true;   // 冷启动：必须先让第一个人注册进来
    const settings = await getSystemSettings(env);
    return settings.allowRegistration === true;  // 默认关闭，只有管理员显式开启才放开
  }

  // ==========================================================================
  //  7. Cloudflare Turnstile 验证
  //     以「系统设置里是否同时配好 Site Key 与 Secret Key」为开关。
  //     没配 → 自动关闭人机验证，保证一键部署后即可注册登录。
  // ==========================================================================
  function isTurnstileEnabled(settings) {
    return Boolean(settings && settings.turnstileSiteKey && settings.turnstileSecretKey);
  }

  async function verifyTurnstile(token, secretKey, ip) {
    if (!secretKey) return true;   // 未配置密钥 → 视为通过
    if (!token) return false;      // 配了密钥却没带 token → 拦截
    const formData = new FormData();
    formData.append('secret', secretKey);
    formData.append('response', token);
    formData.append('remoteip', ip || '');
  
    const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    try {
        const result = await fetch(url, { body: formData, method: 'POST' });
        const outcome = await result.json();
        return outcome.success;
    } catch (e) {
        console.error('Turnstile Verify Error:', e);
        return false;
    }
  }
  
  // --- 会话有效期与滑动续期配置 ---
  // 浏览器 Set-Cookie Max-Age 标准上限为 400 天，此处设为 365 天（31536000 秒）
  const SESSION_TTL = 365 * 86400;
  // 滑动续期冷却间隔：7 天（毫秒）。仅当距上次续期超过 7 天（或旧版会话首次升级）时才重写一次 KV，
  // 保护 Cloudflare Workers KV 免费版每天 1000 次的写入配额。
  const SESSION_RENEW_INTERVAL = 7 * 86400 * 1000;

  function buildAuthCookie(token, maxAge = SESSION_TTL) {
    return `auth_token=${token}; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=${maxAge}`;
  }

  // --- 鉴权逻辑（支持滑动自动续期与旧会话无感升级） ---
  async function checkAuthentication(request, env) {
    const cookieHeader = request.headers.get('Cookie') || '';
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [name, value] = cookie.trim().split('=');
      acc[name] = value;
      return acc;
    }, {});
    const token = cookies.auth_token;
    if (!token) return { ok: false, renewCookie: null };

    const sessionKey = `session_${token}`;
    const storedSession = await env.ACCOUNTING_KV.get(sessionKey);
    if (storedSession === null) return { ok: false, renewCookie: null };

    let renewCookie = null;
    try {
      const sessionData = JSON.parse(storedSession);
      const now = Date.now();
      if (!sessionData.updatedAt || (now - sessionData.updatedAt) > SESSION_RENEW_INTERVAL) {
        sessionData.updatedAt = now;
        await env.ACCOUNTING_KV.put(sessionKey, JSON.stringify(sessionData), { expirationTtl: SESSION_TTL });
        renewCookie = buildAuthCookie(token, SESSION_TTL);
      }
    } catch (e) { /* 解析异常不影响当前鉴权通过 */ }

    return { ok: true, renewCookie };
  }
  
  async function getCurrentUser(request, env) {
    const kv = env.ACCOUNTING_KV;
    const cookieHeader = request.headers.get('Cookie') || '';
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [name, value] = cookie.trim().split('=');
      acc[name] = value;
      return acc;
    }, {});
  
    if (cookies.auth_token) {
      const sessionStr = await kv.get(`session_${cookies.auth_token}`);
      if (sessionStr) {
        return JSON.parse(sessionStr); 
      }
    }
    return null;
  }
  
  // --- R2 逻辑 ---
  async function getTransactionsFromR2(env, userId) {
      const r2Key = `transactions_${userId}.json`;
      const object = await env.ACCOUNTING_BUCKET.get(r2Key);
      if (object !== null) {
          try {
              const data = await object.json();
              return Array.isArray(data) ? data.map(normalizeTransaction) : [];
          } catch (e) { return []; }
      }
      return [];
  }

  // 写入必须原子化。
  // 旧实现是「整体读出 → 修改 → 整体写回」，手机和电脑同时记一笔时，
  // 后写的一方会用自己读到的旧数组覆盖，先写的那笔静默消失（R2 没有事务）。
  // 这里改用带 ETag 的条件写（If-Match）：写入失败说明期间有人改过，
  // 重新读取最新数据后再改一次，最多重试 WRITE_MAX_RETRIES 次。
  const WRITE_MAX_RETRIES = 5;

  async function mutateTransactions(env, userId, mutate) {
      const key = `transactions_${userId}.json`;

      for (let attempt = 0; attempt < WRITE_MAX_RETRIES; attempt++) {
          const object = await env.ACCOUNTING_BUCKET.get(key);
          let data = [];
          let etag = null;

          if (object !== null) {
              etag = object.etag;
              try {
                  const parsed = await object.json();
                  // 顺带把历史转义实体还原，写回时即为干净的原文
                  data = Array.isArray(parsed) ? parsed.map(normalizeTransaction) : [];
              } catch (e) { data = []; }
          }

          const next = mutate(data.slice());

          // 已存在 → 只有 ETag 未变才写；不存在 → 只在仍然不存在时创建
          const onlyIf = etag ? { etagMatches: etag } : { etagDoesNotMatch: '*' };

          let written = null;
          try {
              written = await env.ACCOUNTING_BUCKET.put(key, JSON.stringify(next), { onlyIf });
          } catch (e) {
              // 部分环境不支持 If-None-Match: *，首次写入退化为无条件写
              if (!etag) {
                  written = await env.ACCOUNTING_BUCKET.put(key, JSON.stringify(next));
              } else {
                  throw e;
              }
          }

          if (written !== null) return next;

          // 条件不满足：别人抢先改了，退避后重读重试
          await new Promise(r => setTimeout(r, 20 * (attempt + 1) + Math.random() * 30));
      }

      throw new Error('DATA_CONFLICT');
  }

  // 账单入参校验：新增时所有字段必填，编辑时允许只传要改的字段
  function parseTransactionInput(raw, full) {
      const out = {};

      if (full || raw.type !== undefined) {
          if (raw.type !== 'income' && raw.type !== 'expense') {
              return { error: '类型只能是 income 或 expense' };
          }
          out.type = raw.type;
      }

      if (full || raw.amount !== undefined) {
          const cents = toCents(raw.amount);
          if (!Number.isFinite(parseFloat(raw.amount)) || cents <= 0) {
              return { error: '金额必须是大于 0 的数字' };
          }
          if (cents > 1e11) return { error: '金额过大' };   // 上限 10 亿
          out.cents = cents;
      }

      if (full || raw.category !== undefined) {
          out.category = String(raw.category === undefined ? '默认' : raw.category).trim().slice(0, 32) || '未分类';
      }

      if (full || raw.description !== undefined) {
          out.description = String(raw.description || '').trim().slice(0, 200);
      }

      return out;
  }
  
  // --- API 处理逻辑 ---
  async function handleAPIRequest(request, env, path, method) {
    const kv = env.ACCOUNTING_KV; 
  
    // --- 1. 注册接口 ---
    if (path === '/api/auth/register' && method === 'POST') {
      try {
        // 注册开关：第一个账号注册完成后，注册入口自动关闭。
        // 放在最前面——既省掉无谓的 PBKDF2 开销，也不给关闭后的注册请求留任何旁路。
        if (!(await isRegistrationOpen(env))) {
          return new Response(JSON.stringify({ error: '注册已关闭，仅管理员可在系统设置中重新开启' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
        }

        const { username, password, cfToken } = await request.json();
        if (!username || !password) return new Response(JSON.stringify({ error: '请输入账号和密码' }), { status: 400, headers: { 'Content-Type': 'application/json' } });

        const cleanUsername = sanitize(String(username).trim());
        if (cleanUsername.length < 3 || cleanUsername.length > 64) {
          return new Response(JSON.stringify({ error: '用户名长度需为 3-64 个字符' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }
        if (String(password).length < 6) {
          return new Response(JSON.stringify({ error: '密码至少需要 6 位' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }

        // Turnstile 验证（系统设置里没配密钥时自动跳过）
        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        const settings = await getSystemSettings(env);
        if (isTurnstileEnabled(settings)) {
          const isHuman = await verifyTurnstile(cfToken, settings.turnstileSecretKey, ip);
          if (!isHuman) {
               return new Response(JSON.stringify({ error: '人机验证失败，请刷新重试' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
          }
        }

        const existingUser = await kv.get(`u_${cleanUsername}`);
        if (existingUser) return new Response(JSON.stringify({ error: '用户名已存在' }), { status: 409, headers: { 'Content-Type': 'application/json' } });
  
        const { salt, hash } = await hashPassword(password);
        const userId = generateSecureToken();
        
        const userData = { 
          salt, 
          hash, 
          userId, 
          createdAt: Date.now() 
        };
        
        await kv.put(`u_${cleanUsername}`, JSON.stringify(userData));

        // 第一个注册的用户自动成为管理员（拥有「系统设置」权限）
        const existingAdmin = await kv.get(ADMIN_KEY);
        if (!existingAdmin) await kv.put(ADMIN_KEY, userId);

        // 注册成功即建立会话，直接下发 Cookie。
        // 旧版本注册后再拿同一个 cfToken 去调 /api/auth/login 做「自动登录」，
        // 但 Turnstile 的 token 是一次性的，第二次校验必然失败 —— 这个 bug 会让
        // 新用户注册后卡在「自动登录失败」。改为注册时直接建会话即可。
        const token = generateSecureToken();
        await kv.put(`session_${token}`, JSON.stringify({ userId, username: cleanUsername, updatedAt: Date.now() }), { expirationTtl: SESSION_TTL });

        return new Response(JSON.stringify({ success: true, token }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Set-Cookie': buildAuthCookie(token, SESSION_TTL)
          },
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
      }
    }
  
    // --- 2. 登录接口 ---
    if (path === '/api/auth/login' && method === 'POST') {
      // 1. 从请求体获取 cfToken
      const { username, password, cfToken } = await request.json();
      if (!username || !password) return new Response(JSON.stringify({ error: '请输入账号和密码' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  
      const cleanUsername = sanitize(String(username).trim());
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const rateLimitKey = `limit_${ip}`;
      const settings = await getSystemSettings(env);
      
      // 2. 先验证 Turnstile (系统设置里没配密钥时自动跳过)
      if (isTurnstileEnabled(settings)) {
          const isHuman = await verifyTurnstile(cfToken, settings.turnstileSecretKey, ip);
          if (!isHuman) {
               return new Response(JSON.stringify({ error: '验证失败，请刷新验证码' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
          }
      }

      // 防暴力破解检测 (保留 IP 频率限制作为第二道防线)
      let attempts = parseInt(await kv.get(rateLimitKey) || '0');
      if (attempts >= 5) {
          return new Response(JSON.stringify({ error: '尝试次数过多，请15分钟后再试' }), { status: 429, headers: { 'Content-Type': 'application/json' } });
      }
  
      const userStr = await kv.get(`u_${cleanUsername}`);
      
      if (userStr) {
        const userData = JSON.parse(userStr);
        if (!userData.salt || !userData.hash) {
             return new Response(JSON.stringify({ error: '账号数据需升级，请联系管理员或重新注册' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
        }
  
        const isValid = await verifyPassword(password, userData.salt, userData.hash);
  
        if (isValid) {
          await kv.delete(rateLimitKey);
  
          const token = generateSecureToken();
          await kv.put(`session_${token}`, JSON.stringify({ userId: userData.userId, username: cleanUsername, updatedAt: Date.now() }), { expirationTtl: SESSION_TTL });
          
          return new Response(JSON.stringify({ success: true, token }), {
            status: 200,
            headers: { 
              'Content-Type': 'application/json',
              'Set-Cookie': buildAuthCookie(token, SESSION_TTL)
            },
          });
        }
      }
      
      await kv.put(rateLimitKey, (attempts + 1).toString(), { expirationTtl: 900 });
      return new Response(JSON.stringify({ error: '账号或密码错误' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }
  
    // 3. 登出
    if (path === '/api/auth/logout' && method === 'POST') {
      const cookieHeader = request.headers.get('Cookie') || '';
      const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
        const [name, value] = cookie.trim().split('=');
        acc[name] = value;
        return acc;
      }, {});
      if (cookies.auth_token) await kv.delete(`session_${cookies.auth_token}`);
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Set-Cookie': 'auth_token=; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=0' },
      });
    }
  
    const currentUser = await getCurrentUser(request, env);
    if (!currentUser) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }
    const userId = currentUser.userId;
  
    // --- 当前用户信息（前端用它决定要不要显示「系统设置」入口） ---
    if (path === '/api/me' && method === 'GET') {
      const admin = await isAdmin(env, userId);
      return new Response(JSON.stringify({
        username: currentUser.username,
        userId: userId,
        isAdmin: admin
      }), { headers: { 'Content-Type': 'application/json' } });
    }

    // --- 系统设置（仅管理员） ---
    if (path === '/api/settings') {
      if (!(await isAdmin(env, userId))) {
        return new Response(JSON.stringify({ error: '仅管理员可以访问系统设置' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
      }

      if (method === 'GET') {
        const s = await getSystemSettings(env);
        return new Response(JSON.stringify({
          turnstileSiteKey: s.turnstileSiteKey || '',
          turnstileSecretKeySet: Boolean(s.turnstileSecretKey),
          turnstileSecretKeyMasked: maskSecret(s.turnstileSecretKey),
          turnstileEnabled: isTurnstileEnabled(s),
          // 注册开关：allowRegistration 是管理员的选择，registrationOpen 是当前实际是否可注册
          allowRegistration: s.allowRegistration === true,
          registrationOpen: await isRegistrationOpen(env),
          updatedAt: s.updatedAt || null,
          updatedBy: s.updatedBy || null
        }), { headers: { 'Content-Type': 'application/json' } });
      }

      if (method === 'POST') {
        const body = await request.json();
        const s = await getSystemSettings(env);

        // Site Key 是公开信息，直接覆盖；不传则保持不变
        const siteKey = body.turnstileSiteKey === undefined
          ? (s.turnstileSiteKey || '')
          : String(body.turnstileSiteKey).trim().slice(0, 128);

        // Secret Key 不回显给前端，所以「不传 = 不修改」；显式传空串 = 清空
        let secretKey = s.turnstileSecretKey || '';
        if (body.turnstileSecretKey !== undefined) {
          secretKey = String(body.turnstileSecretKey).trim().slice(0, 256);
        }

        // 注册开关：只认真正的布尔值，传别的类型一律按「关闭」处理，不传则保持不变
        const allowRegistration = body.allowRegistration === undefined
          ? s.allowRegistration === true
          : body.allowRegistration === true;

        if (siteKey && !secretKey) {
          return new Response(JSON.stringify({ error: '只填了 Site Key：Secret Key 也必须填，否则验证码无法通过校验' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }
        if (!siteKey && secretKey) {
          return new Response(JSON.stringify({ error: '只填了 Secret Key：Site Key 也必须填' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }

        const next = {
          ...s,
          turnstileSiteKey: siteKey,
          turnstileSecretKey: secretKey,
          allowRegistration: allowRegistration,
          updatedAt: Date.now(),
          updatedBy: currentUser.username
        };
        await saveSystemSettings(env, next);

        return new Response(JSON.stringify({
          success: true,
          turnstileSiteKey: next.turnstileSiteKey,
          turnstileSecretKeySet: Boolean(next.turnstileSecretKey),
          turnstileSecretKeyMasked: maskSecret(next.turnstileSecretKey),
          turnstileEnabled: isTurnstileEnabled(next),
          allowRegistration: next.allowRegistration === true,
          registrationOpen: await isRegistrationOpen(env),
          updatedAt: next.updatedAt,
          updatedBy: next.updatedBy
        }), { headers: { 'Content-Type': 'application/json' } });
      }
    }

    // --- 账单业务逻辑 (保持不变) ---
    
    if (path === '/api/transactions') {
      if (method === 'GET') {
        const url = new URL(request.url);
        const from = url.searchParams.get('from');
        const to = url.searchParams.get('to');
        const limitRaw = url.searchParams.get('limit');
        const offsetRaw = url.searchParams.get('offset');

        let transactions = await getTransactionsFromR2(env, userId);

        // 可选时间范围（按北京时间日期，闭区间）
        if (from || to) {
          transactions = transactions.filter(t => {
            const key = bjtParts(t.timestamp).dateKey;
            if (from && key < from) return false;
            if (to && key > to) return false;
            return true;
          });
        }

        // 统一按时间倒序，最新在前
        transactions.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));

        // 可选分页：不传 limit 时保持旧行为（返回全部），不破坏现有前端
        if (limitRaw !== null) {
          const limit = Math.min(Math.max(parseInt(limitRaw, 10) || 0, 1), 500);
          const offset = Math.max(parseInt(offsetRaw, 10) || 0, 0);
          transactions = transactions.slice(offset, offset + limit);
        }

        return new Response(JSON.stringify(transactions), { headers: { 'Content-Type': 'application/json' } });
      }
      if (method === 'POST') {
        const rawTx = await request.json();

        // 入参校验：旧版本直接 parseFloat 就存，脏数据（NaN/负数/非法 type）会被
        // JSON.stringify 静默变成 null，污染统计口径且难以排查。
        const parsed = parseTransactionInput(rawTx, true);
        if (parsed.error) {
          return new Response(JSON.stringify({ error: parsed.error }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }

        // 这里存原文，不再做 HTML 转义：转义是渲染层的事，
        // 提前转义会污染导出、搜索和按分类聚合的结果。
        const transaction = {
            id: generateSecureToken(),
            timestamp: new Date().toISOString(),
            type: parsed.type,
            amount: fromCents(parsed.cents),
            category: parsed.category,
            description: parsed.description
        };
        
        let updatedTransactions;
        try {
          updatedTransactions = await mutateTransactions(env, userId, list => {
            list.push(transaction);
            return list;
          });
        } catch (e) {
          return new Response(JSON.stringify({ error: '数据正在被修改，请稍后重试' }), { status: 503, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response(JSON.stringify(updatedTransactions), { status: 201, headers: { 'Content-Type': 'application/json' } });
      }
    }
  
    // 编辑账单：允许只传要修改的字段
    if (path.startsWith('/api/transactions/') && method === 'PUT') {
      const transactionId = path.split('/').pop();
      const rawTx = await request.json();
      const patch = parseTransactionInput(rawTx, false);
      if (patch.error) return jsonError(patch.error, 400);

      let updatedTransactions;
      try {
        updatedTransactions = await mutateTransactions(env, userId, list => {
          const index = list.findIndex(t => t.id === transactionId);
          // 记录不存在时直接抛错，避免白写一次 R2
          if (index === -1) throw new Error('NOT_FOUND');

          const next = list.slice();
          next[index] = {
            ...next[index],
            ...(patch.type !== undefined ? { type: patch.type } : {}),
            ...(patch.cents !== undefined ? { amount: fromCents(patch.cents) } : {}),
            ...(patch.category !== undefined ? { category: patch.category } : {}),
            ...(patch.description !== undefined ? { description: patch.description } : {}),
            updatedAt: new Date().toISOString()
          };
          return next;
        });
      } catch (e) {
        if (e.message === 'NOT_FOUND') return jsonError('记录不存在', 404);
        return jsonError('数据正在被修改，请稍后重试', 503);
      }
      return new Response(JSON.stringify(updatedTransactions), { headers: { 'Content-Type': 'application/json' } });
    }

    if (path.startsWith('/api/transactions/') && method === 'DELETE') {
      const transactionId = path.split('/').pop();
      let filteredTransactions;
      try {
        filteredTransactions = await mutateTransactions(env, userId, list => {
          const next = list.filter(t => t.id !== transactionId);
          if (next.length === list.length) throw new Error('NOT_FOUND');
          return next;
        });
      } catch (e) {
        if (e.message === 'NOT_FOUND') return jsonError('记录不存在', 404);
        return jsonError('数据正在被修改，请稍后重试', 503);
      }
      return new Response(JSON.stringify(filteredTransactions), { headers: { 'Content-Type': 'application/json' } });
    }
  
    if (path === '/api/daily_balance') {
        const transactions = await getTransactionsFromR2(env, userId);
        const url = new URL(request.url);
        // 默认年月取北京时间，避免月初/年初的 UTC 偏移导致查错月份
        const nowBjt = bjtParts(Date.now());
        const targetYear = parseInt(url.searchParams.get('year') || nowBjt.year, 10);
        const targetMonth = parseInt(url.searchParams.get('month') || nowBjt.month, 10);
        const dailyBalances = calculateDailyBalances(transactions, targetYear, targetMonth);
        return new Response(JSON.stringify(dailyBalances), { headers: { 'Content-Type': 'application/json' } });
    }
    
    if (path === '/api/monthly_balance') {
      const transactions = await getTransactionsFromR2(env, userId);
      const url = new URL(request.url);
      const targetYear = parseInt(url.searchParams.get('year') || bjtParts(Date.now()).year, 10);
      const monthlyBalances = calculateMonthlyNetFlow(transactions, targetYear);
      return new Response(JSON.stringify(monthlyBalances), { headers: { 'Content-Type': 'application/json' } });
    }
    
    if (path === '/api/weekly_balance') {
      const transactions = await getTransactionsFromR2(env, userId);
      const weeklyBalances = calculateWeeklyNetFlow(transactions);
      return new Response(JSON.stringify(weeklyBalances), { headers: { 'Content-Type': 'application/json' } });
    }
  
    // 数据分析：一次请求返回分析面板需要的全部指标，避免前端并发打多个接口
    if (path === '/api/analytics' && method === 'GET') {
      const url = new URL(request.url);
      const now = bjtParts(Date.now());
      const period = url.searchParams.get('period') || 'monthly';
      if (!['daily', 'weekly', 'monthly', 'yearly'].includes(period)) {
        return jsonError('period 参数不合法', 400);
      }

      const isDateKey = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s);
      let from = url.searchParams.get('from');
      let to = url.searchParams.get('to');
      if (from && !isDateKey(from)) return jsonError('from 格式应为 YYYY-MM-DD', 400);
      if (to && !isDateKey(to)) return jsonError('to 格式应为 YYYY-MM-DD', 400);

      const preset = periodRange(period, now);
      from = from || preset.from;
      to = to || preset.to;
      if (from > to) return jsonError('起始日期不能晚于结束日期', 400);

      const granularityParam = url.searchParams.get('granularity');
      const granularity = granularityParam === 'month' || granularityParam === 'day'
        ? granularityParam
        : (period === 'yearly' ? 'month' : 'day');

      const transactions = await getTransactionsFromR2(env, userId);
      const data = buildAnalytics(
        transactions,
        { from: from, to: to },
        previousRange(period, { from: from, to: to }),
        granularity
      );
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
    }

    if (path === '/api/summary') {
      const url = new URL(request.url);
      const period = url.searchParams.get('period') || 'daily';
      const transactions = await getTransactionsFromR2(env, userId);
      const summary = calculateSummary(transactions, period);
      return new Response(JSON.stringify(summary), { headers: { 'Content-Type': 'application/json' } });
    }
  
    return new Response('Not Found', { status: 404 });
  }
  
  // --- 统计口径：统一按北京时间（UTC+8）---
  // Workers 运行时时区固定为 UTC，直接调用 getDate() / getMonth() 取到的都是 UTC 值，
  // 会让北京时间 00:00–08:00 的账被算到前一天，周 / 月 / 年的边界也整体早 8 小时。
  // 因此所有「这笔账属于哪一天 / 哪一月」的判断，都必须先转成 BJT 再取值。
  const BJT_OFFSET = 8 * 60 * 60 * 1000;
  const DAY_MS = 86400000;

  function bjtParts(input) {
      const ms = typeof input === 'number' ? input : Date.parse(input);
      const d = new Date(ms + BJT_OFFSET);
      return {
          year: d.getUTCFullYear(),
          month: d.getUTCMonth() + 1,
          day: d.getUTCDate(),
          weekday: d.getUTCDay(),   // 0 = 周日
          dateKey: d.toISOString().slice(0, 10)
      };
  }

  // 北京时间某天 00:00 对应的绝对时刻（毫秒），用于区间过滤
  function bjtMidnightMs(year, month, day) {
      return Date.UTC(year, month - 1, day) - BJT_OFFSET;
  }

  function calculateDailyBalances(transactions, targetYear, targetMonth) {
      const now = bjtParts(Date.now());

      if (targetYear > now.year || (targetYear === now.year && targetMonth > now.month)) {
          return [];
      }

      // 以 BJT 的「日」为键归集，避免 0-8 点的账被算到前一天；金额按分累加
      const dailyNetCents = {};
      transactions.forEach(t => {
          const p = bjtParts(t.timestamp);
          if (p.year !== targetYear || p.month !== targetMonth) return;
          const cents = toCents(t.amount);
          if (cents <= 0) return;
          const net = t.type === 'income' ? cents : -cents;
          dailyNetCents[p.day] = (dailyNetCents[p.day] || 0) + net;
      });

      const daysInMonth = new Date(Date.UTC(targetYear, targetMonth, 0)).getUTCDate();
      // 当月只返回到今天为止：补零会让折线尾部拖一串 0，看起来像支出骤降
      const isCurrentMonth = targetYear === now.year && targetMonth === now.month;
      const lastDay = isCurrentMonth ? now.day : daysInMonth;

      const dailyData = [];
      for (let day = 1; day <= lastDay; day++) {
          const dateKey = `${targetYear}-${String(targetMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          dailyData.push({ day: day, date: dateKey, balance: fromCents(dailyNetCents[day] || 0) });
      }
      return dailyData;
  }
  
  function calculateMonthlyNetFlow(transactions, targetYear) {
      const now = bjtParts(Date.now());
      if (targetYear > now.year) return [];

      const monthlyNetCents = {};
      transactions.forEach(t => {
          const p = bjtParts(t.timestamp);
          if (p.year !== targetYear) return;
          const cents = toCents(t.amount);
          if (cents <= 0) return;
          const net = t.type === 'income' ? cents : -cents;
          monthlyNetCents[p.month] = (monthlyNetCents[p.month] || 0) + net;
      });

      // 当年只返回到当前月份，不补未来月份的 0
      const lastMonth = targetYear === now.year ? now.month : 12;
      const monthlyData = [];
      for (let month = 1; month <= lastMonth; month++) {
          monthlyData.push({ month: month, balance: fromCents(monthlyNetCents[month] || 0) });
      }
      return monthlyData;
  }

  function calculateWeeklyNetFlow(transactions) {
      const now = bjtParts(Date.now());
      const mondayOffset = now.weekday === 0 ? -6 : 1 - now.weekday;
      // 以 BJT 的周一 00:00 为起点，再逐日推算 dateKey
      const startMs = Date.UTC(now.year, now.month - 1, now.day + mondayOffset);

      const dayLabels = ['一', '二', '三', '四', '五', '六', '日'];
      const dataPoints = [];

      // 只到「今天」为止，未来几天不补零
      const todayIndex = now.weekday === 0 ? 6 : now.weekday - 1;
      for (let i = 0; i <= todayIndex; i++) {
          const dateKey = new Date(startMs + i * DAY_MS).toISOString().slice(0, 10);
          dataPoints.push({ day: dayLabels[i], dateKey: dateKey, balance: 0 });
      }

      const weekStartKey = new Date(startMs).toISOString().slice(0, 10);
      const weekEndKey = new Date(startMs + 6 * DAY_MS).toISOString().slice(0, 10);

      const dailyNetCents = {};
      transactions.forEach(t => {
          const p = bjtParts(t.timestamp);
          if (p.dateKey < weekStartKey || p.dateKey > weekEndKey) return;
          const cents = toCents(t.amount);
          if (cents <= 0) return;
          const net = t.type === 'income' ? cents : -cents;
          dailyNetCents[p.dateKey] = (dailyNetCents[p.dateKey] || 0) + net;
      });

      return dataPoints.map(dataPoint => ({
          day: dataPoint.day,
          balance: fromCents(dailyNetCents[dataPoint.dateKey] || 0)
      }));
  }
  
  function getServiceWorker() {
    return `
  const CACHE_NAME = 'aurora-app-v35-ui';
  const urlsToCache = [
    '/manifest.json',
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap'
  ];
  
  self.addEventListener('install', e => {
    e.waitUntil(
      caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache).catch(err => console.error("Cache addAll failed:", err)))
    );
    self.skipWaiting();
  });
  
  self.addEventListener('fetch', e => {
    const url = new URL(e.request.url);

    // 1) API 请求一律不拦截、不缓存。
    //    旧版本会把 /api/transactions 的响应写进 Cache Storage，
    //    同一台设备上换账号登录后可能读到上一个人的账单，属于隐私泄漏。
    if (url.pathname.startsWith('/api/')) return;

    // 2) 非 GET 请求直接放行
    if (e.request.method !== 'GET') return;

    // 3) 页面导航：网络优先，离线时回退缓存（仅缓存未重定向的正常页面，避免将 302 登录页缓存为首页）
    if (e.request.mode === 'navigate') {
        e.respondWith(
            fetch(e.request)
                .then(res => {
                    if (res && res.ok && !res.redirected && url.pathname !== '/login') {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
                    }
                    return res;
                })
                .catch(() => caches.match(e.request).then(r => r || new Response('<h1>离线中</h1><p>请检查网络后重试。</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
        );
        return;
    }

    // 4) 静态资源与 CDN：缓存优先 + 后台静默更新
    e.respondWith(
        caches.match(e.request).then(cached => {
            const network = fetch(e.request).then(res => {
                if (res && (res.ok || res.type === 'opaque')) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
                }
                return res;
            }).catch(() => cached);
            return cached || network;
        })
    );
  });
  
  self.addEventListener('activate', e => {
    e.waitUntil(
      caches.keys().then(names => Promise.all(
        names.map(n => n !== CACHE_NAME ? caches.delete(n) : null)
      )).then(() => self.clients.claim())
    );
  });`;
  }
  
  function getManifest() {
    const iconBase64 = ICON_512;
    
    return `{
      "id": "aurora-accounting-app",
      "name": "极光记账",
      "short_name": "极光",
      "description": "极简高效的个人记账应用",
      "start_url": "/",
      "scope": "/",
      "display": "standalone",
      "display_override": ["window-controls-overlay", "standalone"],
      "background_color": "#020617",
      "theme_color": "#020617",
      "orientation": "portrait",
      "icons": [
        { 
            "src": "${ICON_192}",
            "sizes": "192x192",
            "type": "image/png",
            "purpose": "any maskable" 
        },
        { 
            "src": "${ICON_512}",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "any maskable"
        }
      ],
      "categories": ["finance", "productivity"],
      "shortcuts": [
          {
              "name": "记一笔",
              "short_name": "记账",
              "description": "快速添加一笔新的收支记录",
              "url": "/?add=true", 
              "icons": [{ "src": "${ICON_192}", "sizes": "96x96", "type": "image/png", "purpose": "any maskable" }]
          }
      ]
    }`;
  }
  
  function calculateSummary(transactions, period = 'daily') {
    const now = bjtParts(Date.now());
    const mondayOffset = now.weekday === 0 ? -6 : 1 - now.weekday;

    // 四个周期的起点统一换算成「北京时间当天 00:00」的绝对时刻。
    // 旧实现里 daily 用了 BJT 边界，weekly / monthly / yearly 却用 UTC 边界，
    // 导致每月 1 日 00:00-08:00 的支出漏算进本月。
    const boundaries = {
      daily:   bjtMidnightMs(now.year, now.month, now.day),
      weekly:  bjtMidnightMs(now.year, now.month, now.day + mondayOffset),
      monthly: bjtMidnightMs(now.year, now.month, 1),
      yearly:  bjtMidnightMs(now.year, 1, 1)
    };
    const since = boundaries[period];

    let income = 0, expense = 0, count = 0;
    transactions.forEach(t => {
      const ts = Date.parse(t.timestamp);
      if (since !== undefined && ts < since) return;
      const cents = toCents(t.amount);
      if (cents <= 0) return;
      if (t.type === 'income') income += cents; else expense += cents;
      count++;
    });

    return {
      totalIncome: fromCents(income),
      totalExpense: fromCents(expense),
      balance: fromCents(income - expense),
      transactionCount: count,
      period
    };
  }
  
  // ==========================================================================
  //  数据分析聚合
  //  一次遍历同时产出：总览、分类构成、时间序列、周内分布、环比、Top 交易。
  //  口径：日期按北京时间，金额按分，输出保留两位小数。
  // ==========================================================================
  function addDaysKey(dateKey, days) {
      return new Date(Date.parse(dateKey + 'T00:00:00Z') + days * DAY_MS).toISOString().slice(0, 10);
  }

  function diffDaysKey(fromKey, toKey) {
      return Math.round((Date.parse(toKey + 'T00:00:00Z') - Date.parse(fromKey + 'T00:00:00Z')) / DAY_MS);
  }

  function periodRange(period, now) {
      if (period === 'weekly') {
          const offset = now.weekday === 0 ? -6 : 1 - now.weekday;
          const from = addDaysKey(now.dateKey, offset);
          return { from: from, to: addDaysKey(from, 6) };
      }
      if (period === 'yearly') {
          return { from: `${now.year}-01-01`, to: `${now.year}-12-31` };
      }
      if (period === 'daily') {
          return { from: now.dateKey, to: now.dateKey };
      }
      const from = `${now.year}-${String(now.month).padStart(2, '0')}-01`;
      const to = new Date(Date.UTC(now.year, now.month, 0)).toISOString().slice(0, 10);
      return { from: from, to: to };
  }

  // 环比区间：按「同期」对比，而不是简单的等长上一段。
  // 月：上月 1 日到上月的同一天；年：去年同一区间；周 / 日：等长的上一段。
  // 否则「本月已过 4 天」会去和「上月 31 天」比，环比数字没有意义。
  function previousRange(period, range) {
      const todayKey = bjtParts(Date.now()).dateKey;
      const effectiveTo = range.to > todayKey ? todayKey : range.to;
      const span = Math.max(0, diffDaysKey(range.from, effectiveTo));

      if (period === 'yearly') {
          const shiftYear = (key) => {
              const parts = key.split('-').map(Number);
              return new Date(Date.UTC(parts[0] - 1, parts[1] - 1, parts[2])).toISOString().slice(0, 10);
          };
          return { from: shiftYear(range.from), to: shiftYear(effectiveTo) };
      }

      if (period === 'monthly') {
          const d = new Date(range.from + 'T00:00:00Z');
          const prevFirst = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1)).toISOString().slice(0, 10);
          return { from: prevFirst, to: addDaysKey(prevFirst, span) };
      }

      const to = addDaysKey(range.from, -1);
      return { from: addDaysKey(to, -span), to: to };
  }

  function buildAnalytics(transactions, range, prevRange, granularity) {
      const bucketOf = (dateKey) => granularity === 'month' ? dateKey.slice(0, 7) : dateKey;

      function aggregate(from, to) {
          const acc = {
              incomeCents: 0, expenseCents: 0, count: 0, expenseCount: 0,
              cats: { income: {}, expense: {} },
              buckets: {},
              weekday: [0, 1, 2, 3, 4, 5, 6].map(i => ({ weekday: i, expenseCents: 0, count: 0 })),
              maxExpenseCents: 0, maxIncomeCents: 0,
              expenseItems: []
          };

          transactions.forEach(t => {
              const p = bjtParts(t.timestamp);
              if (p.dateKey < from || p.dateKey > to) return;
              const cents = toCents(t.amount);
              if (cents <= 0) return;

              const type = t.type === 'income' ? 'income' : 'expense';
              const category = t.category || '未分类';
              acc.count++;

              if (type === 'income') {
                  acc.incomeCents += cents;
                  if (cents > acc.maxIncomeCents) acc.maxIncomeCents = cents;
              } else {
                  acc.expenseCents += cents;
                  acc.expenseCount++;
                  if (cents > acc.maxExpenseCents) acc.maxExpenseCents = cents;
                  acc.expenseItems.push({
                      id: t.id, timestamp: t.timestamp, category: category,
                      description: t.description || '', amount: fromCents(cents)
                  });
                  acc.weekday[p.weekday].expenseCents += cents;
              }
              acc.weekday[p.weekday].count++;

              const cat = acc.cats[type][category] || (acc.cats[type][category] = { cents: 0, count: 0 });
              cat.cents += cents;
              cat.count++;

              const key = bucketOf(p.dateKey);
              const bucket = acc.buckets[key] || (acc.buckets[key] = { incomeCents: 0, expenseCents: 0 });
              if (type === 'income') bucket.incomeCents += cents; else bucket.expenseCents += cents;
          });

          return acc;
      }

      const cur = aggregate(range.from, range.to);
      const prev = aggregate(prevRange.from, prevRange.to);

      // 区间可能延伸到未来（本月 / 本年），按今天截断后算「已过天数」
      const todayKey = bjtParts(Date.now()).dateKey;
      const effectiveTo = range.to > todayKey ? todayKey : range.to;
      const elapsedDays = Math.max(1, diffDaysKey(range.from, effectiveTo) + 1);

      const toCategoryList = (map, totalCents) => Object.keys(map)
          .map((category) => ({
              category: category,
              amount: fromCents(map[category].cents),
              count: map[category].count,
              share: totalCents > 0 ? Math.round(map[category].cents / totalCents * 10000) / 10000 : 0
          }))
          .sort((a, b) => b.amount - a.amount);

      // 时间序列：按粒度补齐空白桶，并累计净额
      const series = [];
      let cumulativeCents = 0;

      const pushBucket = (key) => {
          const bucket = cur.buckets[key] || { incomeCents: 0, expenseCents: 0 };
          const net = bucket.incomeCents - bucket.expenseCents;
          cumulativeCents += net;
          series.push({
              key: key,
              income: fromCents(bucket.incomeCents),
              expense: fromCents(bucket.expenseCents),
              net: fromCents(net),
              cumulativeNet: fromCents(cumulativeCents)
          });
      };

      if (granularity === 'month') {
          let cursor = range.from.slice(0, 7);
          const last = effectiveTo.slice(0, 7);
          while (cursor <= last) {
              pushBucket(cursor);
              const d = new Date(cursor + '-01T00:00:00Z');
              cursor = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)).toISOString().slice(0, 7);
          }
      } else {
          let cursor = range.from;
          while (cursor <= effectiveTo) {
              pushBucket(cursor);
              cursor = addDaysKey(cursor, 1);
          }
      }

      const totalIncome = fromCents(cur.incomeCents);
      const totalExpense = fromCents(cur.expenseCents);
      const prevIncome = fromCents(prev.incomeCents);
      const prevExpense = fromCents(prev.expenseCents);
      const delta = (nowV, prevV) => prevV > 0 ? Math.round((nowV - prevV) / prevV * 10000) / 10000 : null;

      let busiest = null;
      Object.keys(cur.buckets).forEach((key) => {
          const cents = cur.buckets[key].expenseCents;
          if (cents > 0 && (!busiest || cents > busiest.cents)) busiest = { key: key, cents: cents };
      });

      return {
          range: {
              from: range.from, to: range.to, effectiveTo: effectiveTo,
              days: diffDaysKey(range.from, range.to) + 1, elapsedDays: elapsedDays
          },
          totals: {
              income: totalIncome,
              expense: totalExpense,
              net: fromCents(cur.incomeCents - cur.expenseCents),
              count: cur.count,
              expenseCount: cur.expenseCount,
              avgDailyIncome: Math.round(cur.incomeCents / elapsedDays) / 100,
              avgDailyExpense: Math.round(cur.expenseCents / elapsedDays) / 100,
              avgTicket: cur.expenseCount ? Math.round(cur.expenseCents / cur.expenseCount) / 100 : 0,
              savingRate: cur.incomeCents > 0
                  ? Math.round((cur.incomeCents - cur.expenseCents) / cur.incomeCents * 10000) / 10000
                  : null
          },
          byCategory: {
              expense: toCategoryList(cur.cats.expense, cur.expenseCents),
              income: toCategoryList(cur.cats.income, cur.incomeCents)
          },
          series: series,
          weekday: cur.weekday.map(w => ({ weekday: w.weekday, expense: fromCents(w.expenseCents), count: w.count })),
          compare: {
              prev: {
                  from: prevRange.from, to: prevRange.to,
                  income: prevIncome, expense: prevExpense,
                  net: fromCents(prev.incomeCents - prev.expenseCents)
              },
              incomeDelta: delta(totalIncome, prevIncome),
              expenseDelta: delta(totalExpense, prevExpense)
          },
          top: cur.expenseItems.sort((a, b) => b.amount - a.amount).slice(0, 5),
          extremes: {
              maxExpense: fromCents(cur.maxExpenseCents),
              maxIncome: fromCents(cur.maxIncomeCents),
              busiestDay: busiest ? { key: busiest.key, expense: fromCents(busiest.cents) } : null
          }
      };
  }

  // --- 登录/注册页面 (HTML + JS) ---
  // registrationOpen：第一个账号注册完成后为 false，登录页不再渲染注册入口
  function getLoginPageHTML(settings, registrationOpen = true) {
      const iconBase64 = ICON_512;

      // Turnstile 配置来自 KV 里的「系统设置」（由管理员在应用内维护），
      // 不再依赖 Cloudflare 环境变量。两个密钥都配好才会渲染验证码组件。
      const turnstileSiteKey = (settings && settings.turnstileSiteKey) ? String(settings.turnstileSiteKey) : '';
      const turnstileEnabled = Boolean(turnstileSiteKey && settings && settings.turnstileSecretKey);

      // 注册开关：由调用方（/login 路由）算好后传进来
      const registrationEnabled = Boolean(registrationOpen);

      return `<!DOCTYPE html>
  <html lang="zh-CN">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
      <title>登录 - 极光记账</title>
      <meta name="theme-color" content="#080b14">
      <link rel="manifest" href="/manifest.json">
      <link rel="apple-touch-icon" href="${iconBase64}">
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
      ${turnstileEnabled ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' : '<!-- Turnstile 未配置：人机验证已自动关闭 -->'}
      <script>
        try { if (localStorage.getItem('app_theme') === 'light') document.documentElement.setAttribute('data-theme', 'light'); } catch (e) {}
      </script>
      <style>
        :root {
            --primary: #7c5cff;
            --primary-2: #a855f7;
            --bg: #080b14;
            --surface: #111726;
            --surface-2: #161d2f;
            --line: rgba(255, 255, 255, 0.08);
            --text: #f2f5fa;
            --text-2: #a6b0c3;
            --text-3: #6b7689;
        }
        [data-theme="light"] {
            --primary: #5b5bd6;
            --bg: #f4f5f8;
            --surface: #ffffff;
            --surface-2: #f7f8fa;
            --line: rgba(15, 23, 42, 0.08);
            --text: #0d1424;
            --text-2: #5a6577;
            --text-3: #8b95a6;
        }

        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

        body {
            margin: 0;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
            min-height: 100vh; display: flex; align-items: center; justify-content: center;
            background-color: var(--bg); color: var(--text);
            padding: 24px; position: relative; overflow: hidden;
            -webkit-font-smoothing: antialiased;
        }
        .aurora-bg {
            position: absolute; inset: -30%;
            z-index: -1;
            background:
                radial-gradient(45% 45% at 20% 15%, rgba(124, 92, 255, 0.22), transparent 70%),
                radial-gradient(40% 40% at 85% 25%, rgba(236, 72, 153, 0.11), transparent 70%),
                radial-gradient(50% 50% at 50% 95%, rgba(124, 92, 255, 0.14), transparent 72%);
            filter: blur(20px);
        }

        .card {
            background: var(--surface);
            border: 1px solid var(--line);
            padding: 36px 28px 28px;
            border-radius: 26px;
            width: 100%; max-width: 380px; text-align: center;
            box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.85);
            position: relative;
        }
        [data-theme="light"] .card { box-shadow: 0 24px 60px -34px rgba(15, 23, 42, 0.4); }

        .logo-img {
            width: 64px; height: 64px; margin-bottom: 18px;
            border-radius: 18px;
            box-shadow: 0 12px 30px -12px rgba(124, 92, 255, 0.9);
        }

        h1 {
            margin: 0 0 6px; font-size: 24px; font-weight: 700;
            color: var(--text); letter-spacing: -0.02em;
        }
        p { margin: 0 0 26px; color: var(--text-3); font-size: 13px; font-weight: 500; }

        .input-group { position: relative; margin-bottom: 10px; }

        input, select {
            width: 100%; padding: 14px 16px; border-radius: 14px;
            border: 1px solid var(--line);
            background: var(--surface-2);
            color: var(--text); font-size: 15px;
            outline: none; text-align: left;
            transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
            box-sizing: border-box; font-family: inherit;
            appearance: none; -webkit-appearance: none;
        }
        select { cursor: pointer; }
        select option { background: var(--surface); color: var(--text); }
        input::placeholder { color: var(--text-3); }
        input:focus, select:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(124, 92, 255, 0.18);
            background: var(--surface);
        }

        .captcha-row { display: flex; align-items: center; justify-content: center; gap: 10px; }
        .captcha-label {
            color: var(--text); font-size: 15px; font-weight: 700;
            min-width: 74px; text-align: right; font-variant-numeric: tabular-nums;
        }
        #captcha-input { width: 120px; text-align: center; padding-left: 10px; padding-right: 10px; }

        button {
            width: 100%; padding: 15px; border-radius: 14px; border: none; margin-top: 14px;
            background: linear-gradient(150deg, var(--primary), var(--primary-2));
            color: #fff; font-size: 15px; font-weight: 700; cursor: pointer;
            transition: transform 0.18s, opacity 0.18s;
            box-shadow: 0 14px 30px -16px rgba(124, 92, 255, 0.95);
            font-family: inherit;
        }
        button:hover { opacity: 0.95; }
        button:active { transform: scale(0.985); }
        button:disabled { opacity: 0.6; cursor: not-allowed; }

        .footer-links {
            margin-top: 20px; display: flex; justify-content: center; align-items: center;
            gap: 12px; font-size: 13px; color: var(--text-3);
        }
        .link-btn { cursor: pointer; transition: color 0.2s; font-weight: 500; }
        .link-btn:hover { color: var(--text); }

        .error, .success {
            font-size: 13px; margin-bottom: 16px; padding: 11px 14px;
            border-radius: 12px; display: none; text-align: left; line-height: 1.5;
        }
        .error { color: #ff8b9c; background: rgba(255, 107, 129, 0.12); border: 1px solid rgba(255, 107, 129, 0.25); }
        .success { color: #4ee0b0; background: rgba(47, 211, 154, 0.12); border: 1px solid rgba(47, 211, 154, 0.25); }
        [data-theme="light"] .error { color: #c02b41; }
        [data-theme="light"] .success { color: #0b7d5e; }

        .mode-register, .mode-reset, .register-only { display: none; }
        .security-label { text-align: left; font-size: 11px; color: var(--text-3); margin: 2px 0 6px 2px; font-weight: 600; letter-spacing: 0.02em; }

        #reset-q-display {
            text-align: left; background: var(--surface-2); border: 1px solid var(--line);
            padding: 12px 14px; border-radius: 14px; margin-bottom: 10px;
            color: var(--text-2); font-size: 13px; line-height: 1.6;
        }

        :focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
        input:focus-visible, select:focus-visible, button:focus-visible { outline: none; }
      </style>
  </head>
  <body>
      <div class="aurora-bg"></div>
      <div class="card">
          <img src="${iconBase64}" class="logo-img" alt="Logo">
          <h1 id="title">欢迎回来</h1>
          <p id="subtitle">登录你的账本，继续记账</p>
          <div id="error" class="error"></div>
          
          <form id="form">
              <div class="input-group">
                  <input type="text" id="username" name="username" placeholder="用户名" required autocomplete="username">
              </div>
              <div class="input-group">
                  <input type="password" id="pwd" name="password" placeholder="密码" required autocomplete="current-password">
              </div>
              
              <div class="input-group register-only" id="group-confirm">
                  <input type="password" id="pwd-confirm" placeholder="再次输入密码" autocomplete="new-password">
              </div>
              
              ${turnstileEnabled ? '<div id="group-turnstile"><div class="cf-turnstile" data-sitekey="' + turnstileSiteKey + '" data-theme="dark"></div></div>' : ''}
  
              <button type="submit" id="btn">立即登录</button>
          </form>
          
          ${registrationEnabled
              ? '<div class="switch-mode" id="switchBtn" onclick="toggleMode()">没有账号？点击注册</div>'
              : '<div class="switch-mode disabled" id="switchBtn">注册已关闭 · 仅管理员可开启</div>'}
      </div>
  
      <script>
          let isLogin = true;
          const TURNSTILE_ENABLED = ${turnstileEnabled};
          const REGISTRATION_OPEN = ${registrationEnabled};
  
          const els = {
              title: document.getElementById('title'),
              subtitle: document.getElementById('subtitle'),
              btn: document.getElementById('btn'),
              switchBtn: document.getElementById('switchBtn'),
              form: document.getElementById('form'),
              error: document.getElementById('error'),
              username: document.getElementById('username'),
              pwd: document.getElementById('pwd'),
              pwdConfirm: document.getElementById('pwd-confirm'),
              regFields: document.querySelectorAll('.register-only')
          };
  
          function toggleMode() {
              // 注册已关闭时只做提示，不切换表单。
              // 后端 /api/auth/register 同样会拒绝，这里是双保险 + 更友好的反馈。
              if (isLogin && !REGISTRATION_OPEN) {
                  showError('注册已关闭，仅管理员可在系统设置中重新开启');
                  return;
              }
              isLogin = !isLogin;
              els.error.style.display = 'none';
              
              if (isLogin) {
                  // 切换到登录模式
                  els.title.innerText = '欢迎回来';
                  els.subtitle.innerText = '登录你的账本，继续记账';
                  els.btn.innerText = '立即登录';
                  els.switchBtn.innerText = '没有账号？点击注册';
                  els.regFields.forEach(el => el.style.display = 'none');
                  
                  els.pwdConfirm.value = '';
              } else {
                  // 切换到注册模式
                  els.title.innerText = '创建账号';
                  els.subtitle.innerText = '设置账号，开始记录收支';
                  els.btn.innerText = '注册并登录';
                  els.switchBtn.innerText = '已有账号？返回登录';
                  els.regFields.forEach(el => el.style.display = 'block');
              }
              // 切换模式时重置验证码
              if (window.turnstile) turnstile.reset();
              els.username.focus();
          }
  
          els.form.onsubmit = async (e) => {
              e.preventDefault();
              els.error.style.display = 'none';
              
              const username = els.username.value.trim();
              const password = els.pwd.value;
              let cfToken = '';
  
              // 1. 验证两次密码是否一致 (仅注册)
              if (!isLogin) {
                  const confirm = els.pwdConfirm.value;
                  if (password !== confirm) {
                      showError('两次输入的密码不一致');
                      els.pwdConfirm.focus();
                      return;
                  }
              }
  
              // 2. 获取 Turnstile Token（仅在后端已配置 Turnstile 时才要求）
              if (TURNSTILE_ENABLED) {
                  cfToken = new FormData(els.form).get('cf-turnstile-response') || '';
                  if (!cfToken) {
                      showError('请完成人机验证');
                      return;
                  }
              }
  
              const originalText = els.btn.innerText;
              els.btn.innerText = '处理中...';
              els.btn.disabled = true;
              
              const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
  
              try {
                  const res = await fetch(endpoint, { 
                      method: 'POST', 
                      headers: { 'Content-Type': 'application/json' }, 
                      body: JSON.stringify({ username, password, cfToken }) 
                  });
                  
                  const data = await res.json();
                  
                  if (res.ok) {
                      // 注册接口现在会直接下发登录 Cookie，无需再调一次登录接口
                      els.btn.innerText = isLogin ? '验证成功' : '注册成功';
                      window.location.href = '/';
                  } else { 
                      throw new Error(data.error || (isLogin ? '登录失败' : '注册失败')); 
                  }
              } catch (e) { 
                  showError(e.message);
                  els.btn.innerText = originalText; 
                  els.btn.disabled = false; 
                  // 失败后重置验证码
                  if (window.turnstile) turnstile.reset();
              }
          }
  
          function showError(msg) {
              els.error.innerText = msg;
              els.error.style.display = 'block';
              // 简单的震动反馈
              els.error.style.animation = 'none';
              els.error.offsetHeight; /* trigger reflow */
              els.error.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';
          }
      </script>
  </body>
  </html>`;
  }
  
  function getHTML() {
    const iconBase64 = ICON_512;
    
    return `<!DOCTYPE html>
  <html lang="zh-CN">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
      <title>极光记账</title>
      <meta name="apple-mobile-web-app-capable" content="yes">
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
      <meta name="theme-color" content="#020617">
      <link rel="manifest" href="/manifest.json">
      <link rel="apple-touch-icon" href="${iconBase64}">
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
      <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
      <style>
          /* ==================================================================
             设计系统 v2
             · 圆角 / 间距 / 阴影统一到有限刻度，避免 20/22/24/32/36 混用
             · 数字统一用系统字体 + tabular-nums，关闭 JetBrains Mono 的斜杠零
             · 结构图标全部改 SVG（emoji 只保留在分类图标里）
             ================================================================== */
          :root {
              --primary: #7c5cff;
              --primary-2: #a855f7;
              --primary-soft: rgba(124, 92, 255, 0.14);
              --success: #2fd39a;
              --success-soft: rgba(47, 211, 154, 0.12);
              --danger: #ff6b81;
              --danger-soft: rgba(255, 107, 129, 0.12);

              --bg: #080b14;
              --surface: #111726;
              --surface-2: #161d2f;
              --surface-3: #1b2436;

              --line: rgba(255, 255, 255, 0.07);
              --line-strong: rgba(255, 255, 255, 0.12);

              --text: #f2f5fa;
              --text-2: #a6b0c3;
              --text-3: #6b7689;

              --r-sm: 12px;
              --r-md: 16px;
              --r-lg: 20px;
              --r-xl: 28px;

              --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.24), 0 10px 30px -18px rgba(0, 0, 0, 0.7);
              --shadow-2: 0 24px 60px -24px rgba(0, 0, 0, 0.8);

              --safe-bottom: env(safe-area-inset-bottom, 20px);

              /* 兼容旧变量名，避免漏改的规则失效 */
              --card-glass: var(--surface);
              --border-glass: var(--line);
              --list-bg: var(--surface-3);
              --dock-bg: rgba(10, 14, 24, 0.88);
              --item-text: var(--text);
              --t-content-bg: var(--surface);
              --chart-grid: rgba(255, 255, 255, 0.06);
          }

          [data-theme="light"] {
              --primary: #5b5bd6;
              --primary-2: #7c3aed;
              --primary-soft: rgba(91, 91, 214, 0.1);
              --success: #0f9d76;
              --success-soft: rgba(15, 157, 118, 0.1);
              --danger: #e0455c;
              --danger-soft: rgba(224, 69, 92, 0.09);

              --bg: #f4f5f8;
              --surface: #ffffff;
              --surface-2: #f7f8fa;
              --surface-3: #eaeef4;

              --line: rgba(15, 23, 42, 0.07);
              --line-strong: rgba(15, 23, 42, 0.13);

              --text: #0d1424;
              --text-2: #5a6577;
              --text-3: #8b95a6;

              --shadow-1: 0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 22px -16px rgba(15, 23, 42, 0.35);
              --shadow-2: 0 24px 60px -30px rgba(15, 23, 42, 0.35);

              --card-glass: var(--surface);
              --border-glass: var(--line);
              --list-bg: var(--surface-3);
              --dock-bg: rgba(255, 255, 255, 0.94);
              --item-text: var(--text);
              --t-content-bg: var(--surface);
              --chart-grid: rgba(15, 23, 42, 0.05);
          }

          * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

          html { -webkit-text-size-adjust: 100%; }

          body {
              margin: 0;
              font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
              background-color: var(--bg);
              color: var(--text);
              min-height: 100vh;
              padding-bottom: calc(124px + var(--safe-bottom));
              background-image: radial-gradient(120% 60% at 50% -10%, rgba(124, 92, 255, 0.16), transparent 60%);
              background-repeat: no-repeat;
              background-attachment: fixed;
              transition: background-color 0.35s ease, color 0.35s ease;
              -webkit-font-smoothing: antialiased;
          }

          [data-theme="light"] body {
              background-image: radial-gradient(120% 50% at 50% -10%, rgba(91, 91, 214, 0.055), transparent 62%);
          }

          /* 数字：统一等宽数字，并关掉 JetBrains Mono 风格的斜杠零 */
          .balance-amount, .stat-val, .t-amt, .kpi-value, .cat-amt, .top-amt, .donut-center span {
              font-variant-numeric: tabular-nums;
              font-feature-settings: "zero" 0;
          }

          /* ---------- 顶部 ---------- */
          header { display: flex; justify-content: space-between; align-items: center; padding: 20px 4px 18px; gap: 12px; }

          .brand { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 10px; letter-spacing: -0.2px; color: var(--text); }
          .brand span { color: var(--text); }
          .brand img { width: 30px; height: 30px; border-radius: 9px; box-shadow: 0 4px 14px rgba(124, 92, 255, 0.35); }

          .header-actions { display: flex; gap: 8px; align-items: center; }

          .icon-btn {
              background: var(--surface-2);
              border: 1px solid var(--line);
              color: var(--text-2);
              width: 34px; height: 34px; border-radius: 11px;
              display: flex; align-items: center; justify-content: center;
              cursor: pointer; transition: background 0.2s, color 0.2s, transform 0.2s;
              padding: 0;
          }
          .icon-btn:hover { color: var(--text); background: var(--surface-3); }
          .icon-btn:active { transform: scale(0.94); }
          .icon-btn svg { width: 17px; height: 17px; display: block; }
          .icon-btn .ico-moon { display: none; }
          [data-theme="light"] .icon-btn .ico-sun { display: none; }
          [data-theme="light"] .icon-btn .ico-moon { display: block; }

          .logout-btn {
              background: transparent;
              border: 1px solid var(--line);
              color: var(--text-2);
              padding: 7px 14px; border-radius: 11px;
              font-size: 12px; font-weight: 600; cursor: pointer;
              transition: background 0.2s, color 0.2s, border-color 0.2s;
              font-family: inherit;
          }
          .logout-btn:hover { color: var(--text); border-color: var(--line-strong); background: var(--surface-2); }

          .container { max-width: 600px; margin: 0 auto; padding: 0 18px; }

          /* ---------- 汇总卡 ---------- */
          .glass {
              background: var(--surface);
              border: 1px solid var(--line);
          }

          .summary-card {
              border-radius: var(--r-xl);
              padding: 26px 22px 22px;
              margin-bottom: 30px;
              position: relative;
              overflow: hidden;
              background: linear-gradient(165deg, #1a2236 0%, #121a2b 55%, #101728 100%);
              border: 1px solid var(--line);
              box-shadow: var(--shadow-2);
          }
          [data-theme="light"] .summary-card {
              background: linear-gradient(165deg, #ffffff 0%, #fbfcfe 100%);
              border-color: rgba(15, 23, 42, 0.09);
              box-shadow: var(--shadow-1);
          }
          .summary-card::before {
              content: '';
              position: absolute; top: -60%; right: -25%;
              width: 260px; height: 260px; border-radius: 50%;
              background: radial-gradient(circle, rgba(124, 92, 255, 0.28), transparent 68%);
              pointer-events: none;
          }
          [data-theme="light"] .summary-card::before {
              background: radial-gradient(circle, rgba(91, 91, 214, 0.1), transparent 68%);
          }

          .balance-label {
              font-size: 12px; color: var(--text-2); margin-bottom: 6px;
              font-weight: 600; letter-spacing: 0.06em;
              display: flex; align-items: center; gap: 6px;
              position: relative;
          }
          .balance-amount {
              font-size: 40px; font-weight: 700; margin-bottom: 26px;
              letter-spacing: -0.03em; color: var(--text);
              line-height: 1.1; position: relative;
              transition: color 0.3s;
          }

          .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; position: relative; }
          .stat-box {
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid var(--line);
              border-radius: var(--r-md);
              padding: 12px 14px;
              display: grid;
              grid-template-columns: auto 1fr;
              column-gap: 10px;
              row-gap: 2px;
              align-items: center;
              transition: background 0.2s, transform 0.15s;
          }
          [data-theme="light"] .stat-box { background: var(--surface-2); }
          .stat-box:active { transform: scale(0.985); }

          .stat-icon-bg {
              grid-column: 1; grid-row: 1 / span 2;
              width: 30px; height: 30px; border-radius: 9px;
              display: flex; align-items: center; justify-content: center;
              font-size: 14px; margin: 0;
          }
          .income .stat-icon-bg { background: var(--success-soft); color: var(--success); }
          .expense .stat-icon-bg { background: var(--danger-soft); color: var(--danger); }

          /* 设置面板里的说明块：纵向排列，无图标 */
          .stat-box.settings-row { display: flex; flex-direction: column; align-items: stretch; gap: 4px; margin-bottom: 14px; }
          .stat-box.settings-row .stat-title { font-size: 12px; }
          .stat-box.settings-row .stat-val { font-size: 14px; }

          .stat-title { grid-column: 2; grid-row: 1; font-size: 11px; color: var(--text-3); font-weight: 600; letter-spacing: 0.02em; }
          .stat-val { grid-column: 2; grid-row: 2; font-size: 15px; font-weight: 700; color: var(--text); letter-spacing: -0.01em; }

          .progress-wrapper {
              height: 6px; background: rgba(255, 255, 255, 0.06);
              border-radius: 99px; overflow: hidden; margin-top: 18px;
              display: flex; gap: 2px; padding: 0; position: relative;
          }
          [data-theme="light"] .progress-wrapper { background: rgba(15, 23, 42, 0.07); }
          .p-bar { height: 100%; border-radius: 99px; transition: width 0.7s cubic-bezier(0.32, 0.72, 0, 1); }
          .p-inc { background: var(--success); }
          .p-exp { background: var(--danger); }

          #dailyChartContainer { height: 156px; width: 100%; position: relative; }
          #chartBlock { margin-bottom: 12px; }

          /* ---------- 列表 ---------- */
          .list-header-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; padding: 0 4px; gap: 12px; }
          .list-title { font-size: 16px; font-weight: 700; color: var(--text); letter-spacing: -0.01em; }
          .list-subtitle { font-size: 11px; color: var(--text-3); font-weight: 500; }

          .list-group { margin-bottom: 20px; }

          .list-date-header {
              font-size: 12px; color: var(--text-2); font-weight: 600;
              padding: 7px 14px; border-radius: var(--r-sm);
              margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;
              background: var(--surface-2);
              border: 1px solid var(--line);
              position: sticky; top: 10px; z-index: 5;
              cursor: pointer; transition: background 0.2s;
              backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
          }
          .list-date-header:active { background: var(--surface-3); }
          .list-date-header span:last-child { font-variant-numeric: tabular-nums; font-weight: 700; color: var(--text-2); }

          .group-items { transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease; max-height: 3000px; opacity: 1; overflow: hidden; }
          .list-group.collapsed .group-items { max-height: 0; opacity: 0; margin: 0; }

          .t-item {
              margin-bottom: 8px;
              border-radius: var(--r-md);
              background: var(--danger-soft);
              overflow: hidden;
              position: relative;
          }
          /* 左滑露出的删除图标 */
          .t-item::before {
              content: '';
              position: absolute; right: 22px; top: 50%;
              width: 20px; height: 20px;
              transform: translateY(-50%);
              background-color: var(--danger);
              -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6'/%3E%3C/svg%3E") center/contain no-repeat;
              mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6'/%3E%3C/svg%3E") center/contain no-repeat;
              z-index: 1;
          }

          .t-content {
              position: relative; z-index: 2; width: 100%;
              background: var(--t-content-bg);
              border: 1px solid var(--line);
              border-radius: var(--r-md);
              padding: 11px 14px;
              display: flex; align-items: center;
              transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.2s;
          }
          .t-content:active { background: var(--surface-2); }
          [data-theme="light"] .t-content { border-color: rgba(15, 23, 42, 0.08); }

          .t-icon {
              width: 38px; height: 38px;
              border-radius: 12px;
              background: var(--surface-2);
              border: 1px solid var(--line);
              display: flex; align-items: center; justify-content: center;
              font-size: 17px;
              margin-right: 12px; flex-shrink: 0;
          }

          .t-info { flex: 1; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 2px; }
          .t-name { font-weight: 600; font-size: 14px; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.01em; }
          .t-meta { font-size: 11px; color: var(--text-3); font-weight: 500; }

          .t-amt { font-size: 14px; font-weight: 700; letter-spacing: -0.01em; flex-shrink: 0; margin-left: 10px; }
          .amt-in { color: var(--success); }
          .amt-out { color: var(--text); }

          /* ---------- 分析面板 ---------- */
          .analytics-panel { display: none; flex-direction: column; gap: 12px; margin-bottom: 26px; }

          .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .kpi {
              background: var(--surface);
              border: 1px solid var(--line);
              border-radius: var(--r-md);
              padding: 13px 15px;
              box-shadow: var(--shadow-1);
          }
          .kpi-label { font-size: 11px; color: var(--text-3); font-weight: 600; letter-spacing: 0.02em; }
          .kpi-value { font-size: 18px; font-weight: 700; margin-top: 5px; color: var(--text); letter-spacing: -0.02em; }

          .analytics-block {
              background: var(--surface);
              border: 1px solid var(--line);
              border-radius: var(--r-lg);
              padding: 16px;
              box-shadow: var(--shadow-1);
          }
          .analytics-head {
              display: flex; justify-content: space-between; align-items: baseline;
              margin-bottom: 14px; font-size: 13px; font-weight: 700; color: var(--text);
          }
          .analytics-sub { font-size: 11px; font-weight: 500; color: var(--text-3); font-variant-numeric: tabular-nums; }
          .analytics-empty { font-size: 12px; color: var(--text-3); text-align: center; padding: 16px 0; }

          .donut-row { display: flex; gap: 16px; align-items: center; }
          .donut-box { position: relative; width: 116px; height: 116px; flex-shrink: 0; }
          .donut-box canvas { width: 116px !important; height: 116px !important; }
          .donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; gap: 1px; }
          .donut-center span { font-size: 13px; font-weight: 700; color: var(--text); }
          .donut-center em { font-style: normal; font-size: 10px; color: var(--text-3); }

          .cat-list { flex: 1; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
          .cat-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; color: var(--text); margin-bottom: 5px; gap: 8px; }
          .cat-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
          .cat-amt { color: var(--text-3); flex-shrink: 0; font-size: 11px; }
          .cat-track { height: 4px; border-radius: 99px; background: var(--surface-3); overflow: hidden; }
          .cat-fill { height: 100%; border-radius: 99px; transition: width 0.6s cubic-bezier(0.32, 0.72, 0, 1); }

          .top-list { display: flex; flex-direction: column; gap: 2px; }
          .top-row { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text); padding: 7px 0; border-bottom: 1px solid var(--line); }
          .top-row:last-child { border-bottom: none; }
          .top-rank { width: 20px; height: 20px; border-radius: 6px; background: var(--surface-2); font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--text-3); }
          .top-row:first-child .top-rank { background: var(--primary-soft); color: var(--primary); }
          .top-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .top-amt { color: var(--danger); flex-shrink: 0; font-weight: 600; font-size: 13px; }

          /* ---------- 底部导航 ---------- */
          .dock-container {
              position: fixed; bottom: 22px; left: 0; right: 0;
              display: flex; justify-content: center; z-index: 100;
              padding-bottom: var(--safe-bottom);
              pointer-events: none;
          }
          /* 内容在导航下方渐隐，避免文字从半透明 Dock 里透出来 */
          .dock-container::before {
              content: '';
              position: fixed; left: 0; right: 0; bottom: 0;
              height: 150px;
              background: linear-gradient(to top, var(--bg) 24%, rgba(0, 0, 0, 0));
              pointer-events: none;
              z-index: -1;
          }

          .dock {
              pointer-events: auto;
              background: var(--dock-bg);
              backdrop-filter: blur(24px) saturate(180%);
              -webkit-backdrop-filter: blur(24px) saturate(180%);
              border: 1px solid var(--line-strong);
              border-radius: 26px;
              padding: 8px 18px;
              display: flex; align-items: center; gap: 18px;
              box-shadow: var(--shadow-2);
          }

          .nav-item {
              display: flex; flex-direction: column; align-items: center; justify-content: center;
              gap: 3px; color: var(--text-3); font-size: 10px; font-weight: 600;
              cursor: pointer; transition: color 0.2s; width: 46px; padding: 4px 0;
          }
          .nav-icon { display: flex; align-items: center; justify-content: center; height: 22px; transition: transform 0.2s, color 0.2s; }
          .nav-icon svg { width: 21px; height: 21px; display: block; }
          .nav-item.active { color: var(--text); }
          .nav-item.active .nav-icon { transform: translateY(-1px); }
          .nav-item:active .nav-icon { transform: scale(0.9); }

          .add-btn {
              width: 52px; height: 52px;
              background: linear-gradient(150deg, var(--primary), var(--primary-2));
              border-radius: 18px;
              display: flex; align-items: center; justify-content: center;
              color: #fff; cursor: pointer;
              box-shadow: 0 12px 28px -10px rgba(124, 92, 255, 0.75);
              transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.22s;
              border: none;
              flex-shrink: 0;
          }
          .add-btn svg { width: 24px; height: 24px; }
          .add-btn:active { transform: scale(0.92); box-shadow: 0 8px 18px -8px rgba(124, 92, 255, 0.7); }

          /* ---------- 底部弹层 ---------- */
          .modal-sheet {
              position: fixed; bottom: 0; left: 0; right: 0;
              background: var(--surface);
              border-radius: var(--r-xl) var(--r-xl) 0 0;
              padding: 12px 20px 24px; z-index: 1000;
              transform: translateY(110%);
              transition: transform 0.42s cubic-bezier(0.32, 0.72, 0, 1);
              border-top: 1px solid var(--line-strong);
              box-shadow: var(--shadow-2);
              padding-bottom: max(24px, var(--safe-bottom));
              max-height: 92vh;
              overflow-y: auto;
          }
          .modal-sheet.active { transform: translateY(0); }

          .sheet-handle { width: 40px; height: 4px; background: var(--line-strong); border-radius: 10px; margin: 4px auto 22px auto; }

          .segment-control { display: flex; background: var(--surface-2); padding: 4px; border-radius: var(--r-md); margin-bottom: 20px; position: relative; border: 1px solid var(--line); }
          .segment-btn { flex: 1; padding: 10px; text-align: center; font-weight: 600; color: var(--text-3); border-radius: 12px; cursor: pointer; position: relative; z-index: 2; transition: color 0.2s; font-size: 14px; }
          .segment-btn.active { color: var(--text); }
          .segment-indicator { position: absolute; top: 4px; left: 4px; bottom: 4px; width: calc(50% - 4px); border-radius: 12px; transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1); z-index: 1; }
          .indicator-inc { background: var(--success-soft); box-shadow: inset 0 0 0 1px rgba(47, 211, 154, 0.25); }
          .indicator-exp { background: var(--danger-soft); box-shadow: inset 0 0 0 1px rgba(255, 107, 129, 0.25); }

          .input-row { display: flex; gap: 10px; margin-bottom: 12px; }
          .modern-input {
              width: 100%; background: var(--surface-2);
              border: 1px solid var(--line);
              padding: 15px 16px; border-radius: var(--r-md);
              color: var(--text); font-size: 15px; outline: none;
              transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
              font-weight: 500;
              font-family: inherit;
              -webkit-appearance: none;
              appearance: none;
          }
          .modern-input::placeholder { color: var(--text-3); }
          .modern-input:focus {
              border-color: var(--primary);
              box-shadow: 0 0 0 3px var(--primary-soft);
              background: var(--surface);
          }
          .amount-input { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }

          .primary-btn {
              width: 100%; padding: 16px;
              background: linear-gradient(150deg, var(--primary), var(--primary-2));
              color: #fff;
              border: none; border-radius: var(--r-md);
              font-size: 15px; font-weight: 700;
              cursor: pointer; margin-top: 10px;
              box-shadow: 0 12px 26px -14px rgba(124, 92, 255, 0.9);
              transition: transform 0.18s, opacity 0.18s;
              font-family: inherit;
          }
          .primary-btn:active { transform: scale(0.98); opacity: 0.92; }
          .primary-btn:disabled { opacity: 0.6; }

          .overlay {
              position: fixed; inset: 0;
              background: rgba(4, 6, 12, 0.6);
              backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
              z-index: 900; opacity: 0; pointer-events: none; transition: opacity 0.3s;
          }
          .overlay.active { opacity: 1; pointer-events: auto; }

          /* ---------- 空状态 ---------- */
          .empty-state {
              text-align: center; padding: 56px 20px 48px;
              color: var(--text-3); font-size: 13px;
              display: flex; flex-direction: column; align-items: center; gap: 6px;
          }
          .empty-state::before {
              content: '';
              width: 56px; height: 56px; margin-bottom: 10px;
              background-color: var(--text-3);
              opacity: 0.5;
              -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='17' rx='3'/%3E%3Cpath d='M3 9h18M8 2v4M16 2v4M8 14h3M8 17h6'/%3E%3C/svg%3E") center/contain no-repeat;
              mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='17' rx='3'/%3E%3Cpath d='M3 9h18M8 2v4M16 2v4M8 14h3M8 17h6'/%3E%3C/svg%3E") center/contain no-repeat;
          }
          .empty-state b { display: block; font-size: 14px; font-weight: 600; color: var(--text-2); }
          .empty-state .empty-hint { font-size: 12px; }
          .empty-state .empty-cta {
              margin-top: 12px; padding: 9px 18px; border-radius: 99px;
              background: var(--primary-soft); color: var(--primary);
              font-size: 13px; font-weight: 600; border: none; cursor: pointer;
              font-family: inherit;
          }

          /* ---------- 确认弹窗 ---------- */
          .alert-box {
              position: fixed; top: 50%; left: 50%;
              transform: translate(-50%, -50%) scale(0.94);
              background: var(--surface); border: 1px solid var(--line-strong);
              padding: 26px 22px 20px; border-radius: var(--r-lg);
              width: 82%; max-width: 320px; z-index: 2000;
              text-align: center; opacity: 0; pointer-events: none;
              transition: opacity 0.22s, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
              box-shadow: var(--shadow-2);
          }
          .alert-box.active { opacity: 1; pointer-events: auto; transform: translate(-50%, -50%) scale(1); }
          .alert-box h3 { color: var(--text); }
          .alert-btns { display: flex; gap: 10px; margin-top: 22px; }
          .alert-btn { flex: 1; padding: 12px; border-radius: 12px; font-weight: 600; border: none; cursor: pointer; font-size: 14px; transition: transform 0.15s, opacity 0.15s; font-family: inherit; }
          .alert-btn:active { transform: scale(0.97); }
          .btn-cancel { background: var(--surface-2); color: var(--text); }
          .btn-delete { background: var(--danger); color: #fff; }

          /* ---------- Toast ---------- */
          .toast-root {
              position: fixed; left: 50%; bottom: calc(110px + var(--safe-bottom));
              transform: translateX(-50%);
              display: flex; flex-direction: column; align-items: center; gap: 8px;
              z-index: 3000; pointer-events: none; width: calc(100% - 40px); max-width: 420px;
          }
          .toast {
              display: flex; align-items: center; gap: 8px;
              padding: 11px 16px; border-radius: 14px;
              background: var(--surface-3);
              border: 1px solid var(--line-strong);
              color: var(--text);
              font-size: 13px; font-weight: 500;
              box-shadow: var(--shadow-2);
              opacity: 0; transform: translateY(10px);
              transition: opacity 0.24s, transform 0.24s;
              max-width: 100%;
          }
          .toast.show { opacity: 1; transform: translateY(0); }
          .toast::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--success); flex-shrink: 0; }
          .toast.error::before { background: var(--danger); }
          .toast.error { border-color: rgba(255, 107, 129, 0.35); }

          /* ---------- 安装提示 ---------- */
          .install-prompt {
              position: fixed; bottom: -200px; left: 16px; right: 16px;
              background: var(--surface);
              border: 1px solid var(--line-strong);
              border-radius: var(--r-lg); padding: 14px 16px;
              z-index: 5000; display: flex; align-items: center; gap: 14px;
              box-shadow: var(--shadow-2);
              transition: bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
          }
          .install-prompt.show { bottom: calc(96px + var(--safe-bottom)); }
          .app-icon-preview { width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(150deg, var(--primary), var(--primary-2)); flex-shrink: 0; }
          .install-text { flex: 1; min-width: 0; }
          .install-title { font-weight: 700; color: var(--text); font-size: 14px; margin-bottom: 2px; }
          .install-desc { color: var(--text-3); font-size: 12px; }
          .install-btn {
              background: var(--primary); color: #fff; border: none;
              padding: 9px 18px; border-radius: 99px;
              font-weight: 600; font-size: 13px; cursor: pointer;
              font-family: inherit; flex-shrink: 0;
          }
          .close-install {
              position: absolute; top: 8px; right: 10px;
              width: 24px; height: 24px; background: transparent;
              border-radius: 50%; color: var(--text-3);
              display: flex; align-items: center; justify-content: center;
              font-size: 14px; cursor: pointer; border: none;
          }

          /* ---------- 可访问性 ---------- */
          :focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: 8px; }
          button:focus:not(:focus-visible) { outline: none; }
          /* 输入框本身已有边框高亮，不再叠加焦点环 */
          .modern-input:focus-visible { outline: none; }

          @media (prefers-reduced-motion: reduce) {
              *, *::before, *::after {
                  animation-duration: 0.01ms !important;
                  transition-duration: 0.01ms !important;
              }
          }
      </style>
  </head>
  <body>
      <div class="overlay" id="overlay" onclick="closeAll()"></div>
  
      <div class="container">
          <header>
              <div class="brand">
                  <img src="${iconBase64}" alt="logo"> <span>极光记账</span>
              </div>
              <div class="header-actions">
                  <button class="icon-btn" onclick="toggleTheme()" id="themeBtn" aria-label="切换主题"><svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg><svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.6 8.6 0 019.8 3.5a8.6 8.6 0 1010.7 10.7z"/></svg></button>
                  <button class="icon-btn" onclick="openSettings()" id="settingsBtn" style="display:none" title="系统设置" aria-label="系统设置"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7.5h9M18.5 7.5H20M4 16.5h1.5M11 16.5h9"/><circle cx="15.5" cy="7.5" r="2.4"/><circle cx="8.5" cy="16.5" r="2.4"/></svg></button>
                  <button class="logout-btn" onclick="logout()">退出</button>
              </div>
          </header>
  
          <div class="summary-card glass">
              <div class="balance-label" id="balanceLabel">今日净额</div>
              <div class="balance-amount" id="balanceDisplay">¥0.00</div>
              
              <div class="stats-grid">
                  <div class="stat-box income">
                      <div class="stat-icon-bg">↓</div>
                      <div class="stat-title">本期收入</div>
                      <div class="stat-val" id="incomeDisplay">0.00</div>
                  </div>
                  <div class="stat-box expense">
                      <div class="stat-icon-bg">↑</div>
                      <div class="stat-title">本期支出</div>
                      <div class="stat-val" id="expenseDisplay">0.00</div>
                  </div>
              </div>
              
              <div class="progress-wrapper">
                  <div class="p-bar p-inc" id="barIncome" style="width: 50%"></div>
                  <div class="p-bar p-exp" id="barExpense" style="width: 50%"></div>
              </div>
          </div>
  
          <div id="chartBlock" class="analytics-block" style="display:none">
              <div class="analytics-head">
                  <span>收支趋势</span>
                  <span class="analytics-sub">净额</span>
              </div>
              <div id="dailyChartContainer">
                  <canvas id="dailyBalanceChart"></canvas>
                  <div id="chartFallback" class="analytics-empty" style="display:none">图表库未加载（离线或网络受限），统计数字仍然准确</div>
              </div>
          </div>

          <div id="analyticsPanel" class="analytics-panel">
              <div class="kpi-grid">
                  <div class="kpi">
                      <div class="kpi-label">日均收入</div>
                      <div class="kpi-value" id="kpiAvgDailyIncome">¥0.00</div>
                  </div>
                  <div class="kpi">
                      <div class="kpi-label">单笔均值</div>
                      <div class="kpi-value" id="kpiAvgTicket">¥0.00</div>
                  </div>
                  <div class="kpi">
                      <div class="kpi-label">日均支出</div>
                      <div class="kpi-value" id="kpiAvgDaily">¥0.00</div>
                  </div>
                  <div class="kpi">
                      <div class="kpi-label">结余率</div>
                      <div class="kpi-value" id="kpiSavingRate">—</div>
                  </div>
              </div>
  
              <div class="analytics-block">
                  <div class="analytics-head">
                      <span>支出构成</span>
                      <span class="analytics-sub" id="analyticsRange">—</span>
                  </div>
                  <div class="donut-row">
                      <div class="donut-box">
                          <canvas id="categoryChart"></canvas>
                          <div class="donut-center">
                              <span id="donutTotal">¥0</span>
                              <em>总支出</em>
                          </div>
                      </div>
                      <div class="cat-list" id="categoryList"></div>
                  </div>
              </div>
  
              <div class="analytics-block">
                  <div class="analytics-head"><span>单笔 Top 5</span></div>
                  <div class="top-list" id="topList"></div>
              </div>
          </div>
  
          <div class="list-header-row">
              <span class="list-title">账单明细</span>
              <span class="list-subtitle">点击编辑 · 左滑删除</span>
          </div>
          <div id="list" class="transaction-list">
              <div class="empty-state"><b>还没有记录</b><span class="empty-hint">记下第一笔，开始看清钱的流向</span><button class="empty-cta" onclick="openAddModal()">记一笔</button></div>
          </div>
      </div>
  
      <div class="dock-container">
          <div class="dock">
              <div class="nav-item active" id="nav-daily" onclick="setPeriod('daily', this)">
                  <div class="nav-icon"><svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg></div>今日
              </div>
              <div class="nav-item" id="nav-weekly" onclick="setPeriod('weekly', this)">
                  <div class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5.5 20v-6M12 20V9M18.5 20v-3"/><path d="M3.2 20.4h17.6"/></svg></div>本周
              </div>
              
              <button class="add-btn" onclick="openAddModal()" aria-label="记一笔"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5.5v13M5.5 12h13"/></svg></button>
              
              <div class="nav-item" id="nav-monthly" onclick="setPeriod('monthly', this)">
                  <div class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.4" y="5" width="17.2" height="15.4" rx="3"/><path d="M3.4 9.8h17.2M8 2.9v3.3M16 2.9v3.3"/></svg></div>本月
              </div>
              <div class="nav-item" id="nav-yearly" onclick="setPeriod('yearly', this)">
                  <div class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 16.4l5.2-5.6 4 3 6.4-7"/><path d="M15.2 6.6h3.8v3.8"/><path d="M3.2 20.4h17.6"/></svg></div>本年
              </div>
          </div>
      </div>
  
      <div id="addModal" class="modal-sheet">
          <div class="sheet-handle"></div>
          <form id="addForm">
              <div class="segment-control">
                  <div class="segment-indicator" id="segIndicator"></div>
                  <div class="segment-btn active" id="btnIncome" onclick="setType('income')">收入</div>
                  <div class="segment-btn" id="btnExpense" onclick="setType('expense')">支出</div>
              </div>
              
              <div class="input-row">
                  <div style="flex: 1.5">
                      <input type="number" inputmode="decimal" id="amount" class="modern-input amount-input" placeholder="0.00" step="0.01" required>
                  </div>
                  <div style="flex: 1">
                      <select id="category" class="modern-input" style="-webkit-appearance: none;">
                          <option value="默认">分类</option>
                      </select>
                  </div>
              </div>
              
              <div style="margin-bottom: 20px;">
                  <input type="text" id="desc" class="modern-input" placeholder="备注 (选填)">
              </div>
              
              <button type="submit" class="primary-btn">确认保存</button>
          </form>
      </div>
  
      <div id="editModal" class="modal-sheet">
          <div class="sheet-handle"></div>
          <form id="editForm">
              <div class="segment-control">
                  <div class="segment-indicator" id="editSegIndicator"></div>
                  <div class="segment-btn active" id="editBtnIncome" onclick="setEditType('income')">收入</div>
                  <div class="segment-btn" id="editBtnExpense" onclick="setEditType('expense')">支出</div>
              </div>
              
              <div class="input-row">
                  <div style="flex: 1.5">
                      <input type="number" inputmode="decimal" id="editAmount" class="modern-input amount-input" placeholder="0.00" step="0.01" required>
                  </div>
                  <div style="flex: 1">
                      <select id="editCategory" class="modern-input" style="-webkit-appearance: none;"></select>
                  </div>
              </div>
              
              <div style="margin-bottom: 20px;">
                  <input type="text" id="editDesc" class="modern-input" placeholder="备注 (选填)">
              </div>
              
              <button type="submit" class="primary-btn">保存修改</button>
          </form>
      </div>
  
      <div id="deleteModal" class="alert-box">
          <div style="font-size: 48px; margin-bottom: 16px;">🗑️</div>
          <h3 style="margin: 0; color: white; font-size: 20px;">确认删除?</h3>
          <p style="color: var(--text-muted); margin: 8px 0 0 0; font-size: 14px;">该记录将无法恢复。</p>
          <div class="alert-btns">
              <button class="alert-btn btn-cancel" onclick="cancelDelete()">取消</button>
              <button class="alert-btn btn-delete" onclick="confirmDelete()">删除</button>
          </div>
      </div>
      
      <div id="settingsModal" class="modal-sheet">
          <div class="sheet-handle"></div>

          <div class="list-header-row" style="padding:0;margin-bottom:16px;">
              <span class="list-title">系统设置</span>
              <span class="list-subtitle" id="settingsStatus">读取中...</span>
          </div>

          <div class="stat-box settings-row">
              <div class="stat-title">当前账号</div>
              <div class="stat-val" id="settingsWho" style="font-size:14px;">-</div>
          </div>

          <div class="stat-box settings-row">
              <div class="stat-title">注册开关</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px;">
                  <div class="stat-val" id="settingsRegState" style="font-size:13px;line-height:1.4;">读取中...</div>
                  <button type="button" id="settingsRegBtn" onclick="toggleRegistration()" style="flex-shrink:0;padding:8px 16px;border-radius:99px;border:1px solid var(--border-glass);background:rgba(125,125,125,0.12);color:var(--text);font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;">切换</button>
              </div>
              <div style="font-size:11px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
                  第一个账号注册完成后<b>自动关闭</b>，陌生人无法再自助注册。<br>
                  需要给家人开号时临时开启，用完记得关掉。
              </div>
          </div>

          <div style="font-size:12px;color:var(--text-muted);line-height:1.8;margin-bottom:20px;">
              Turnstile 人机验证用于阻挡机器人注册与撞库。<br>
              密钥保存在服务端 KV，<b>不会下发到浏览器</b>；两项都填才会生效，<br>
              保存后对<b>下一次打开登录页</b>生效。
          </div>

          <div style="margin-bottom:16px;">
              <div class="stat-title" style="margin-bottom:8px;">TURNSTILE_SITE_KEY &nbsp;·&nbsp; 站点密钥（公开）</div>
              <input type="text" id="setSiteKey" class="modern-input" placeholder="0x4AAAAAAA..." autocomplete="off" spellcheck="false">
          </div>

          <div style="margin-bottom:12px;">
              <div class="stat-title" style="margin-bottom:8px;">TURNSTILE_SECRET_KEY &nbsp;·&nbsp; 密钥（保密）</div>
              <input type="password" id="setSecretKey" class="modern-input" placeholder="未配置" autocomplete="new-password" spellcheck="false">
          </div>

          <div id="settingsHint" style="font-size:12px;color:var(--text-muted);min-height:20px;margin-bottom:16px;"></div>

          <button type="button" class="primary-btn" id="settingsSaveBtn" onclick="saveSettings()">保存设置</button>
          <button type="button" id="settingsClearBtn" onclick="clearSettings()" style="width:100%;padding:16px;margin-top:12px;border-radius:22px;background:transparent;border:1px solid var(--danger);color:var(--danger);font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;">关闭验证码（清空密钥）</button>
      </div>

      <div id="installPrompt" class="install-prompt">
          <div class="close-install" onclick="hideInstallPrompt()">✕</div>
          <div class="app-icon-preview"></div>
          <div class="install-text">
              <div class="install-title">安装 极光记账</div>
              <div class="install-desc">获得原生 APP 体验，离线可用</div>
          </div>
          <button class="install-btn" onclick="installApp()">安装</button>
      </div>
  
      <div id="toastRoot" class="toast-root" aria-live="polite"></div>

      <script>
          // Chart.js 走 CDN，离线或网络受限时可能拿不到。
          // 旧代码在脚本第一行就访问 Chart.defaults，库没加载会直接抛错，
          // 导致整个页面脚本中断（连记账都用不了）。这里做存在性判断。
          if (typeof Chart !== 'undefined') {
              Chart.defaults.color = '#64748b';
              Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
              Chart.defaults.scale.grid.display = false;
          }

          // 渲染时统一转义：数据以原文存储，转义只在输出到 HTML 时做
          function escapeHtml(str) {
              return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => (
                  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
              ));
          }

          // 金额格式化：千分位 + 两位小数（用 toLocaleString，避免在模板字符串里写正则转义）
          function fmtNum(n) {
              const v = Number(n) || 0;
              return v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          }

          function fmtMoney(n) {
              const v = Number(n) || 0;
              return (v < 0 ? '-¥' : '¥') + Math.abs(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          }

          // Toast：替代 alert，非阻塞、可叠加，错误停留更久
          function toast(msg, type) {
              const root = document.getElementById('toastRoot');
              if (!root) return;
              const el = document.createElement('div');
              el.className = 'toast' + (type === 'error' ? ' error' : '');
              el.textContent = msg;
              root.appendChild(el);
              requestAnimationFrame(() => el.classList.add('show'));
              setTimeout(() => {
                  el.classList.remove('show');
                  setTimeout(() => el.remove(), 260);
              }, type === 'error' ? 3200 : 1800);
          }


          const CAT_COLORS = ['#7c3aed', '#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#94a3b8'];
          
          let state = { type: 'income', editType: 'income', period: 'daily', categories: { expense: ['餐饮 🍔', '购物 🛍️', '交通 🚗', '住房 🏠', '娱乐 🎮', '医疗 💊', '订阅 📅', '其他 📝'], income: ['工资 💰', '奖金 💎', '理财 📈', '兼职 💼', '红包 🧧', '其他 📝'] }, chartInstance: null, categoryChart: null, transactions: [] };
          let pendingDelete = null; 
          let editingId = null;
          
          let deferredPrompt;
          window.addEventListener('beforeinstallprompt', (e) => {
              e.preventDefault();
              deferredPrompt = e;
              if (!localStorage.getItem('pwa_prompt_dismissed')) {
                  setTimeout(() => {
                      document.getElementById('installPrompt').classList.add('show');
                  }, 3000); 
              }
          });
  
          function initTheme() {
              const savedTheme = localStorage.getItem('app_theme');
              if (savedTheme === 'light') {
                  document.documentElement.setAttribute('data-theme', 'light');
              }
          }
  
          function toggleTheme() {
              const current = document.documentElement.getAttribute('data-theme');
              const btn = document.getElementById('themeBtn');
              if (current === 'light') {
                  document.documentElement.removeAttribute('data-theme');
                  localStorage.setItem('app_theme', 'dark');
              } else {
                  document.documentElement.setAttribute('data-theme', 'light');
                  localStorage.setItem('app_theme', 'light');
              }
              const meta = document.querySelector('meta[name="theme-color"]');
              if (meta) meta.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'light' ? '#f4f5f8' : '#080b14');
              if (state.chartInstance) refreshChart(); 
          }
          window.toggleTheme = toggleTheme;
          
          function installApp() {
              if (deferredPrompt) {
                  deferredPrompt.prompt();
                  deferredPrompt.userChoice.then((choiceResult) => {
                      if (choiceResult.outcome === 'accepted') {
                          localStorage.setItem('pwa_prompt_dismissed', 'true');
                      }
                      deferredPrompt = null;
                      hideInstallPrompt();
                  });
              }
          }
          
          function hideInstallPrompt() {
              document.getElementById('installPrompt').classList.remove('show');
              localStorage.setItem('pwa_prompt_dismissed', 'true');
          }
  
          function init() {
              initTheme();
              updateCategoryOptions(); setType('income'); loadData(); loadMe();
              if ('serviceWorker' in navigator) {
                  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').then(reg => console.log('SW Registered')));
              }
              handleUrlShortcuts();

              // 图表库没加载成功时给出提示，而不是让页面静默空白
              if (typeof Chart === 'undefined') {
                  const canvas = document.getElementById('dailyBalanceChart');
                  if (canvas) canvas.style.display = 'none';
                  const fb = document.getElementById('chartFallback');
                  if (fb) fb.style.display = 'block';
              }

              // 键盘弹起时把当前输入框滚进可视区（新增 / 编辑 / 系统设置面板）
              document.querySelectorAll('#addModal input, #addModal select, #editModal input, #editModal select, #settingsModal input').forEach(el => {
                  el.addEventListener('focus', () => {
                      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
                  });
              });
          }
  
          function toggleGroup(id) { 
              const el = document.getElementById(id); 
              if (el) {
                  el.classList.toggle('collapsed'); 
                  vibrate();
              }
          }
          window.toggleGroup = toggleGroup;
  
          function handleUrlShortcuts() {
              const urlParams = new URLSearchParams(window.location.search);
              const add = urlParams.get('add'); const period = urlParams.get('period');
              if (add === 'true') openAddModal(); else if (period) { const navEl = document.getElementById(\`nav-\${period}\`); if (navEl) setPeriod(period, navEl); }
              if (add || period) window.history.replaceState(null, null, window.location.pathname); 
          }
  
          function vibrate() { if (window.navigator.vibrate) window.navigator.vibrate(50); }
          function openAddModal() { document.getElementById('addModal').classList.add('active'); document.getElementById('overlay').classList.add('active'); document.getElementById('amount').focus(); vibrate(); }
          function closeAll() { document.getElementById('addModal').classList.remove('active'); document.getElementById('editModal').classList.remove('active'); document.getElementById('deleteModal').classList.remove('active'); document.getElementById('settingsModal').classList.remove('active'); document.getElementById('overlay').classList.remove('active'); if (pendingDelete) { pendingDelete.content.style.transform = 'translateX(0)'; pendingDelete = null; } }
          function openDeleteModal(id, element, content) { pendingDelete = { id, element, content }; document.getElementById('deleteModal').classList.add('active'); document.getElementById('overlay').classList.add('active'); vibrate(); }
          function cancelDelete() { closeAll(); }
  
          async function confirmDelete() {
              if (!pendingDelete) return;
              const { id, element, content } = pendingDelete;
              element.style.height = element.offsetHeight + 'px'; element.style.transition = 'all 0.4s ease';
              requestAnimationFrame(() => { element.style.height = '0'; element.style.marginBottom = '0'; element.style.opacity = '0'; element.style.transform = 'scale(0.9)'; });
              closeAll();
              try {
                  const res = await apiFetch('/api/transactions/' + id, { method: 'DELETE' });
                  const updatedList = await res.json();
                  if (!res.ok) {
                      // 记录已不存在（比如另一台设备刚删过）：提示后重新拉取，别让界面卡在假数据上
                      toast(updatedList.error || '删除失败', 'error');
                      loadData();
                      return;
                  }
                  setTimeout(() => { renderList(updatedList); loadSummaryOnly(); refreshChart(); loadAnalytics(); }, 400);
              } catch (e) {
                  if (e && e.message !== 'UNAUTHORIZED') toast('删除失败，请稍后重试', 'error');
                  loadData();
              }
          }
          window.cancelDelete = cancelDelete; window.confirmDelete = confirmDelete; window.closeAll = closeAll;
  
          function setType(type) { 
              state.type = type; 
              const indicator = document.getElementById('segIndicator'); const btnInc = document.getElementById('btnIncome'); const btnExp = document.getElementById('btnExpense');
              if (type === 'income') { indicator.style.transform = 'translateX(0%)'; indicator.className = 'segment-indicator indicator-inc'; btnInc.classList.add('active'); btnExp.classList.remove('active'); } 
              else { indicator.style.transform = 'translateX(100%)'; indicator.className = 'segment-indicator indicator-exp'; btnExp.classList.add('active'); btnInc.classList.remove('active'); }
              updateCategoryOptions(); vibrate(); 
          }
          
          function updateCategoryOptions() { const select = document.getElementById('category'); select.innerHTML = ''; state.categories[state.type].forEach(c => { const opt = document.createElement('option'); opt.value = c.split(' ')[0]; opt.textContent = c; select.appendChild(opt); }); }
  
          function setPeriod(period, el) {
              state.period = period; 
              document.querySelectorAll('.nav-item').forEach(t => t.classList.remove('active')); 
              if (el) el.classList.add('active'); 
              
              const listHeader = document.querySelector('.list-header-row');
              const listContainer = document.getElementById('list');
              
              if (period === 'daily') {
                  if(listHeader) listHeader.style.display = 'flex';
                  if(listContainer) listContainer.style.display = 'block';
                  loadData(); 
              } else {
                  if(listHeader) listHeader.style.display = 'none';
                  if(listContainer) listContainer.style.display = 'none';
                  loadSummaryOnly(); 
              }
              
              vibrate();
              
              const periodLabels = { daily: '今日净额', weekly: '本周净额', monthly: '本月净额', yearly: '本年净额' };
              const balanceLabel = document.getElementById('balanceLabel');
              if (balanceLabel) balanceLabel.textContent = periodLabels[period] || '本期净额';

              const chartContainer = document.getElementById('chartBlock');
              const panel = document.getElementById('analyticsPanel');
              if (['monthly', 'yearly', 'weekly'].includes(period)) { 
                  chartContainer.style.display = 'block'; 
                  if (panel) panel.style.display = 'flex';
                  setTimeout(refreshChart, 50); 
                  loadAnalytics();
              } else { 
                  chartContainer.style.display = 'none'; 
                  if (panel) panel.style.display = 'none';
                  if (state.chartInstance) { state.chartInstance.destroy(); state.chartInstance = null; } 
                  if (state.categoryChart) { state.categoryChart.destroy(); state.categoryChart = null; }
              }
          }

          // ==================== 数据分析 ====================

          async function loadAnalytics() {
              if (state.period === 'daily') return;
              try {
                  const res = await apiFetch('/api/analytics?period=' + state.period);
                  if (!res.ok) throw new Error('ANALYTICS_FAILED');
                  renderAnalytics(await res.json());
              } catch (e) {
                  if (e && e.message !== 'UNAUTHORIZED') console.error(e);
              }
          }

          function renderAnalytics(d) {
              if (!d || !d.totals) return;

              document.getElementById('kpiAvgDailyIncome').textContent = fmtMoney(d.totals.avgDailyIncome);
              document.getElementById('kpiAvgDaily').textContent = fmtMoney(d.totals.avgDailyExpense);
              document.getElementById('kpiAvgTicket').textContent = fmtMoney(d.totals.avgTicket);

              const sr = d.totals.savingRate;
              document.getElementById('kpiSavingRate').textContent =
                  sr === null || sr === undefined ? '—' : (Math.round(sr * 1000) / 10) + '%';

              const rangeEl = document.getElementById('analyticsRange');
              if (rangeEl) rangeEl.textContent = d.range.from.slice(5) + ' ~ ' + d.range.effectiveTo.slice(5);

              const cats = (d.byCategory && d.byCategory.expense) ? d.byCategory.expense : [];
              const total = d.totals.expense || 0;
              const donutTotal = document.getElementById('donutTotal');
              if (donutTotal) donutTotal.textContent = '¥' + Math.round(total).toLocaleString('zh-CN');

              const listEl = document.getElementById('categoryList');
              if (listEl) {
                  if (!cats.length) {
                      listEl.innerHTML = '<div class="analytics-empty">本期还没有支出</div>';
                  } else {
                      listEl.innerHTML = cats.slice(0, 5).map((c, i) => {
                          const pct = Math.round(c.share * 1000) / 10;
                          return '<div class="cat-row">' +
                              '<div class="cat-top"><span class="cat-name">' + escapeHtml(c.category) + '</span>' +
                              '<span class="cat-amt">' + fmtMoney(c.amount) + ' · ' + pct + '%</span></div>' +
                              '<div class="cat-track"><div class="cat-fill" style="width:' + Math.max(pct, 2) + '%;background:' + CAT_COLORS[i % CAT_COLORS.length] + '"></div></div>' +
                              '</div>';
                      }).join('');
                  }
              }

              renderCategoryChart(cats.slice(0, 6), total);
              renderTopList(d.top || []);
          }

          function renderCategoryChart(cats, total) {
              const canvas = document.getElementById('categoryChart');
              if (!canvas) return;
              if (state.categoryChart) { state.categoryChart.destroy(); state.categoryChart = null; }
              if (typeof Chart === 'undefined' || !cats.length || !total) return;

              state.categoryChart = new Chart(canvas.getContext('2d'), {
                  type: 'doughnut',
                  data: {
                      labels: cats.map(c => c.category),
                      datasets: [{
                          data: cats.map(c => c.amount),
                          backgroundColor: cats.map((c, i) => CAT_COLORS[i % CAT_COLORS.length]),
                          borderWidth: 0,
                          hoverOffset: 4
                      }]
                  },
                  options: {
                      responsive: true,
                      maintainAspectRatio: false,
                      cutout: '72%',
                      animation: { duration: 700, easing: 'easeOutQuart' },
                      plugins: {
                          legend: { display: false },
                          tooltip: { callbacks: { label: (c) => ' ' + c.label + ' ¥' + Number(c.parsed).toFixed(2) } }
                      }
                  }
              });
          }

          function renderTopList(items) {
              const el = document.getElementById('topList');
              if (!el) return;
              if (!items.length) {
                  el.innerHTML = '<div class="analytics-empty">暂无数据</div>';
                  return;
              }
              el.innerHTML = items.map((t, i) =>
                  '<div class="top-row">' +
                      '<div class="top-rank">' + (i + 1) + '</div>' +
                      '<div class="top-name">' + escapeHtml(t.description || t.category) + '</div>' +
                      '<div class="top-amt">−' + fmtNum(t.amount) + '</div>' +
                  '</div>'
              ).join('');
          }

          // ==================== 编辑账单 ====================

          function openEditModal(id) {
              const tx = (state.transactions || []).find(t => t.id === id);
              if (!tx) return;
              editingId = id;
              document.getElementById('editAmount').value = tx.amount;
              document.getElementById('editDesc').value = tx.description || '';
              setEditType(tx.type, tx.category);
              document.getElementById('editModal').classList.add('active');
              document.getElementById('overlay').classList.add('active');
              vibrate();
          }

          function setEditType(type, selected) {
              state.editType = type;
              const indicator = document.getElementById('editSegIndicator');
              const btnInc = document.getElementById('editBtnIncome');
              const btnExp = document.getElementById('editBtnExpense');
              if (!indicator || !btnInc || !btnExp) return;

              if (type === 'income') {
                  indicator.style.transform = 'translateX(0%)';
                  indicator.className = 'segment-indicator indicator-inc';
                  btnInc.classList.add('active'); btnExp.classList.remove('active');
              } else {
                  indicator.style.transform = 'translateX(100%)';
                  indicator.className = 'segment-indicator indicator-exp';
                  btnExp.classList.add('active'); btnInc.classList.remove('active');
              }
              updateEditCategories(selected);
          }

          function updateEditCategories(selected) {
              const select = document.getElementById('editCategory');
              if (!select) return;
              const values = (state.categories[state.editType] || []).map(c => c.split(' ')[0]);
              // 历史分类可能不在预设列表里（比如自定义过），补进去避免编辑时被改掉
              if (selected && !values.includes(selected)) values.unshift(selected);
              select.innerHTML = values.map(v => '<option value="' + escapeHtml(v) + '">' + escapeHtml(v) + '</option>').join('');
              if (selected) select.value = selected;
          }

          document.getElementById('editForm').onsubmit = async (e) => {
              e.preventDefault();
              if (!editingId) return;
              const btn = e.target.querySelector('button');
              btn.disabled = true; btn.innerText = '保存中...';
              try {
                  const res = await apiFetch('/api/transactions/' + editingId, {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                          type: state.editType,
                          amount: document.getElementById('editAmount').value,
                          category: document.getElementById('editCategory').value,
                          description: document.getElementById('editDesc').value
                      })
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error || '保存失败');
                  closeAll();
                  editingId = null;
                  renderList(data);
                  loadSummaryOnly();
                  refreshChart();
                  loadAnalytics();
                  toast('已保存');
              } catch (err) {
                  if (err && err.message !== 'UNAUTHORIZED') toast(err.message, 'error');
              } finally {
                  btn.disabled = false; btn.innerText = '保存修改';
              }
          };
          
          async function apiFetch(url, options) {
              const res = await fetch(url, options);
              if (res.status === 401) {
                  window.location.href = '/login';
                  throw new Error('UNAUTHORIZED');
              }
              return res;
          }
          async function refreshChart() { if (state.period === 'monthly') await loadDailyChart(); if (state.period === 'yearly') await loadYearlyChart(); if (state.period === 'weekly') await loadWeeklyChart(); }
          async function loadData() { try { const [txRes, sumRes] = await Promise.all([ apiFetch('/api/transactions'), apiFetch('/api/summary?period=' + state.period) ]); const transactions = await txRes.json(); const summary = await sumRes.json(); renderSummary(summary); renderList(transactions); } catch (e) { if (e && e.message !== 'UNAUTHORIZED') console.error(e); } }
          async function loadSummaryOnly() { try { const sumRes = await apiFetch('/api/summary?period=' + state.period); renderSummary(await sumRes.json()); } catch (e) {} }
          
          async function loadDailyChart() { const now = new Date(); const res = await apiFetch(\`/api/daily_balance?year=\${now.getFullYear()}&month=\${now.getMonth() + 1}\`); renderChart((await res.json()).map(d => ({ label: d.day, value: d.balance })), '日'); }
          async function loadYearlyChart() { const res = await apiFetch(\`/api/monthly_balance?year=\${new Date().getFullYear()}\`); renderChart((await res.json()).map(d => ({ label: d.month, value: d.balance })), '月'); }
          async function loadWeeklyChart() { const res = await apiFetch(\`/api/weekly_balance\`); renderChart((await res.json()).map(d => ({ label: d.day, value: d.balance })), ''); }
  
          function renderChart(data, suffix) {
               if (typeof Chart === 'undefined') {
                   const fb = document.getElementById('chartFallback');
                   if (fb) fb.style.display = 'block';
                   return;
               }
               const ctx = document.getElementById('dailyBalanceChart').getContext('2d');
               if (state.chartInstance) { state.chartInstance.destroy(); }
               
               const gradientInc = ctx.createLinearGradient(0, 0, 0, 160); 
               gradientInc.addColorStop(0, '#2fd39a'); gradientInc.addColorStop(1, 'rgba(47, 211, 154, 0.35)');
               
               const gradientExp = ctx.createLinearGradient(0, 0, 0, 160); 
               gradientExp.addColorStop(0, '#ff6b81'); gradientExp.addColorStop(1, 'rgba(255, 107, 129, 0.35)');
               
               state.chartInstance = new Chart(ctx, { 
                   type: 'bar', 
                   data: { 
                       labels: data.map(d => d.label), 
                       datasets: [{ 
                           label: '净流量', 
                           data: data.map(d => d.value), 
                           backgroundColor: data.map(d => d.value >= 0 ? gradientInc : gradientExp), 
                           borderRadius: 6, 
                           borderSkipped: false,
                           categoryPercentage: 0.72,
                           barPercentage: 0.62, 
                       }] 
                   }, 
                   options: { 
                       responsive: true, 
                       maintainAspectRatio: false, 
                       animation: { duration: 1000, easing: 'easeOutQuart' },
                       plugins: { 
                           legend: { display: false }, 
                           tooltip: { 
                               backgroundColor: 'rgba(30, 41, 59, 0.9)', 
                               padding: 12, cornerRadius: 14, 
                               titleFont: { size: 13 }, bodyFont: { family: 'JetBrains Mono' },
                               callbacks: { label: (c) => ' ¥' + Math.abs(c.parsed.y).toFixed(2) } 
                           } 
                       }, 
                       scales: { 
                           x: { grid: { display: false, drawBorder: false }, ticks: { font: { size: 10 }, color: '#6b7689', maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, border: { display: false } }, 
                           y: { display: false, grid: { display: false }, beginAtZero: true } 
                       } 
                   } 
               });
          }
  
          function renderSummary(data) {
              const balEl = document.getElementById('balanceDisplay'); animateValue(balEl, parseFloat(balEl.innerText.replace(/[¥,]/g,'')) || 0, data.balance);
              document.getElementById('incomeDisplay').innerText = fmtNum(data.totalIncome); document.getElementById('expenseDisplay').innerText = fmtNum(data.totalExpense);
              const total = data.totalIncome + data.totalExpense; const incPct = total === 0 ? 0 : (data.totalIncome/total*100); const expPct = total === 0 ? 0 : (data.totalExpense/total*100);
              document.getElementById('barIncome').style.width = incPct + '%'; document.getElementById('barExpense').style.width = expPct + '%';
              const progressEl = document.querySelector('.progress-wrapper');
              if (progressEl) progressEl.style.display = total === 0 ? 'none' : 'flex';
          }
  
          function animateValue(obj, start, end) {
              let startTimestamp = null; const duration = 1000;
              const step = (timestamp) => { if (!startTimestamp) startTimestamp = timestamp; const progress = Math.min((timestamp - startTimestamp) / duration, 1); const ease = 1 - Math.pow(1 - progress, 5); obj.innerHTML = fmtMoney(start + ease * (end - start)); if (progress < 1) window.requestAnimationFrame(step); }; window.requestAnimationFrame(step);
          }
  
          function renderList(list) {
              const container = document.getElementById('list');
              state.transactions = Array.isArray(list) ? list : [];
              if (list.length === 0) { container.innerHTML = '<div class="empty-state"><b>还没有记录</b><span class="empty-hint">点下方 + 记下第一笔</span><button class="empty-cta" onclick="openAddModal()">记一笔</button></div>'; return; }
              const getIcon = (cat) => { const map = {'餐饮':'🍔','购物':'🛍️','交通':'🚗','住房':'🏠','娱乐':'🎮','医疗':'💊','工资':'💰','奖金':'💎','理财':'📈','兼职':'💼','红包':'🧧','其他':'📝','默认':'📝'}; return map[cat] || '📝'; };
              const sortedList = list.slice().sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));
              const groupedList = sortedList.reduce((groups, item) => { const dateKey = item.timestamp.substring(0, 10); if (!groups[dateKey]) groups[dateKey] = []; groups[dateKey].push(item); return groups; }, {});
              const formatDate = (dateStr) => { const d = new Date(dateStr); const today = new Date(); if (d.toDateString() === today.toDateString()) return '今天'; return (d.getMonth() + 1) + '月' + d.getDate() + '日 · ' + ['周日','周一','周二','周三','周四','周五','周六'][d.getDay()]; };
  
              let html = '';
              const sortedDateKeys = Object.keys(groupedList).sort((a, b) => new Date(b) - new Date(a));
              
              sortedDateKeys.forEach((dateKey, index) => {
                  const items = groupedList[dateKey]; 
                  const dayTotal = items.reduce((sum, t) => sum + (t.type==='income'?parseFloat(t.amount):-parseFloat(t.amount)), 0);
                  const groupId = \`group-\${dateKey}\`;
                  const isCollapsed = index >= 3;
                  
                  html += \`
                  <div class="list-group \${isCollapsed ? 'collapsed' : ''}" id="\${groupId}">
                      <div class="list-date-header" onclick="toggleGroup('\${groupId}')">
                          <span>\${formatDate(dateKey)}</span>
                          <span>\${dayTotal > 0 ? '+' : ''}\${fmtNum(dayTotal)}</span>
                      </div>
                      <div class="group-items">
                          \${items.map(t => \`<div class="t-item" data-id="\${t.id}"><div class="t-content"><div class="t-icon">\${getIcon(t.category)}</div><div class="t-info"><div class="t-name">\${escapeHtml(t.description || t.category)}</div><div class="t-meta">\${new Date(t.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</div></div><div class="t-amt \${t.type === 'income' ? 'amt-in' : 'amt-out'}">\${t.type === 'income' ? '+' : '−'} \${fmtNum(t.amount)}</div></div></div>\`).join('')}
                      </div>
                  </div>\`;
              });
              container.innerHTML = html;
              container.querySelectorAll('.t-item').forEach(item => {
                  const content = item.querySelector('.t-content'); 
                  let startX = 0; 
                  let startY = 0; 
                  let isDragging = false;
                  
                  item.addEventListener('touchstart', (e) => { 
                      startX = e.touches[0].clientX; 
                      startY = e.touches[0].clientY; 
                      content.style.transition = 'none'; 
                      isDragging = false;
                      suppressClick = false;
                  }, { passive: true });
                  
                  item.addEventListener('touchmove', (e) => { 
                      const currentX = e.touches[0].clientX;
                      const currentY = e.touches[0].clientY;
                      const diffX = currentX - startX; 
                      const diffY = currentY - startY;
  
                      // 防误触逻辑：水平移动 > 垂直移动时才触发左滑
                      if (Math.abs(diffX) > Math.abs(diffY) && diffX < 0) {
                           if (diffX > -120) { 
                               content.style.transform = \`translateX(\${diffX}px)\`; 
                               isDragging = true; 
                               suppressClick = true;
                           } 
                      }
                  }, { passive: true });
                  
                  item.addEventListener('touchend', (e) => { 
                      content.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; 
                      const currentOffset = parseInt(content.style.transform.replace('translateX(', '')) || 0; 
                      if (currentOffset < -75) { 
                          openDeleteModal(item.dataset.id, item, content); 
                          suppressClick = true;
                      } else { 
                          content.style.transform = 'translateX(0)'; 
                      } 
                      isDragging = false; 
                  });

                  // 点击（非滑动）进入编辑面板
                  content.addEventListener('click', () => {
                      if (suppressClick) { suppressClick = false; return; }
                      openEditModal(item.dataset.id);
                  });
              });
          }
  
          document.getElementById('addForm').onsubmit = async (e) => {
              e.preventDefault(); const btn = e.target.querySelector('button'); btn.disabled = true; btn.innerText = '保存中...';
              try { 
                  const res = await apiFetch('/api/transactions', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ type: state.type, amount: document.getElementById('amount').value, category: document.getElementById('category').value, description: document.getElementById('desc').value }) }); 
                  const updatedList = await res.json();
                  if (!res.ok) throw new Error(updatedList.error || '保存失败');
                  document.getElementById('amount').value = ''; document.getElementById('desc').value = ''; closeAll(); 
                  renderList(updatedList); loadSummaryOnly(); refreshChart(); loadAnalytics();
                  toast('已记一笔');
              } catch(e) { if (e && e.message !== 'UNAUTHORIZED') toast(e.message || '保存失败', 'error'); } finally { btn.disabled = false; btn.innerText = '确认保存'; }
          };
  
          // ==================== 系统设置（仅管理员可见） ====================
          let me = null;
          let clearArmed = false;
          let clearTimer = null;
          let settingsState = null; // 最近一次读到的系统设置，供「注册开关」按钮取反

          async function loadMe() {
              try {
                  const res = await fetch('/api/me');
                  if (!res.ok) return;
                  me = await res.json();
                  if (me.isAdmin) {
                      document.getElementById('settingsBtn').style.display = 'flex';
                  }
              } catch (e) { /* 拿不到就当作非管理员，入口不显示 */ }
          }

          function openSettings() {
              closeAll();
              clearArmed = false;
              if (clearTimer) clearTimeout(clearTimer);
              document.getElementById('settingsClearBtn').innerText = '关闭验证码（清空密钥）';
              document.getElementById('settingsWho').innerText = me ? (me.username + ' · 管理员') : '管理员';
              document.getElementById('settingsModal').classList.add('active');
              document.getElementById('overlay').classList.add('active');
              loadSettings();
              vibrate();
          }

          // Secret Key 永不回显，只显示掩码提示
          function renderSettingsState(d) {
              settingsState = d;
              const secretInput = document.getElementById('setSecretKey');
              secretInput.value = '';
              secretInput.placeholder = d.turnstileSecretKeySet
                  ? ('已配置：' + d.turnstileSecretKeyMasked + '（留空则不修改）')
                  : '未配置';
              document.getElementById('settingsStatus').innerText = d.turnstileEnabled ? '✅ 已开启' : '⚪ 未开启';

              // 注册开关状态
              const regState = document.getElementById('settingsRegState');
              const regBtn = document.getElementById('settingsRegBtn');
              if (regState && regBtn) {
                  regState.innerText = d.allowRegistration
                      ? '已开启 · 允许自助注册'
                      : '已关闭 · 仅现有账号可登录';
                  regBtn.innerText = d.allowRegistration ? '关闭注册' : '开启注册';
              }
          }

          // 注册开关：默认在第一个账号注册完成后自动关闭，这里只做「临时开启 / 再关闭」
          async function toggleRegistration() {
              const hint = document.getElementById('settingsHint');
              const btn = document.getElementById('settingsRegBtn');
              const next = !(settingsState && settingsState.allowRegistration);

              btn.disabled = true;
              try {
                  const res = await fetch('/api/settings', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ allowRegistration: next })
                  });
                  const d = await res.json();
                  if (!res.ok) throw new Error(d.error || '操作失败');
                  renderSettingsState(d);
                  hint.innerText = next
                      ? '已开启注册。新账号注册完成后请及时关闭。'
                      : '已关闭注册。登录页的注册入口会一并消失。';
                  vibrate();
              } catch (e) {
                  hint.innerText = e.message;
              } finally {
                  btn.disabled = false;
              }
          }
          window.toggleRegistration = toggleRegistration;

          async function loadSettings() {
              const hint = document.getElementById('settingsHint');
              hint.innerText = '读取中...';
              try {
                  const res = await fetch('/api/settings');
                  const d = await res.json();
                  if (!res.ok) { hint.innerText = d.error || '读取失败'; return; }
                  document.getElementById('setSiteKey').value = d.turnstileSiteKey || '';
                  renderSettingsState(d);
                  hint.innerText = d.updatedAt
                      ? ('上次更新：' + new Date(d.updatedAt).toLocaleString('zh-CN') + (d.updatedBy ? ' · ' + d.updatedBy : ''))
                      : '尚未配置过。';
              } catch (e) {
                  hint.innerText = '网络错误，请重试';
              }
          }

          async function saveSettings() {
              const btn = document.getElementById('settingsSaveBtn');
              const hint = document.getElementById('settingsHint');
              const siteKey = document.getElementById('setSiteKey').value.trim();
              const secret = document.getElementById('setSecretKey').value.trim();

              // 只填了 Site Key 时要把「保持原 Secret」表达出来 —— 不传该字段即可
              const payload = { turnstileSiteKey: siteKey };
              if (secret) payload.turnstileSecretKey = secret;

              btn.disabled = true; btn.innerText = '保存中...';
              try {
                  const res = await fetch('/api/settings', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(payload)
                  });
                  const d = await res.json();
                  if (!res.ok) throw new Error(d.error || '保存失败');
                  renderSettingsState(d);
                  hint.innerText = '已保存。下次打开登录页时生效。';
                  vibrate();
              } catch (e) {
                  hint.innerText = e.message;
              } finally {
                  btn.disabled = false; btn.innerText = '保存设置';
              }
          }

          // 危险操作用「再点一次确认」，避免误触清空密钥
          async function clearSettings() {
              const btn = document.getElementById('settingsClearBtn');
              const hint = document.getElementById('settingsHint');

              if (!clearArmed) {
                  clearArmed = true;
                  btn.innerText = '再点一次确认关闭';
                  if (clearTimer) clearTimeout(clearTimer);
                  clearTimer = setTimeout(() => {
                      clearArmed = false;
                      btn.innerText = '关闭验证码（清空密钥）';
                  }, 4000);
                  return;
              }

              clearArmed = false;
              if (clearTimer) clearTimeout(clearTimer);
              btn.innerText = '关闭验证码（清空密钥）';
              btn.disabled = true;
              try {
                  const res = await fetch('/api/settings', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ turnstileSiteKey: '', turnstileSecretKey: '' })
                  });
                  const d = await res.json();
                  if (!res.ok) throw new Error(d.error || '操作失败');
                  document.getElementById('setSiteKey').value = '';
                  renderSettingsState(d);
                  hint.innerText = '已关闭人机验证。';
                  vibrate();
              } catch (e) {
                  hint.innerText = e.message;
              } finally {
                  btn.disabled = false;
              }
          }

          window.openSettings = openSettings;
          window.saveSettings = saveSettings;
          window.clearSettings = clearSettings;

          function logout() { fetch('/api/auth/logout', {method:'POST'}).then(() => window.location.href = '/login'); }
          init();
      </script>
  </body>
  </html>`;
  }