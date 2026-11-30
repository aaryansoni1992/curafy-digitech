/**
 * Curafy Digitech - Blog Dynamic Controller
 * Handles article listing, search filtering, category tabs, and featured spotlight
 */

(function () {
  let allBlogs = [];
  let activeCategory = 'All';
  let searchQuery = '';

  document.addEventListener('DOMContentLoaded', initBlog);

  async function initBlog() {
    setupFilters();
    await loadBlogsData();
  }

  async function loadBlogsData() {
    const grid = document.getElementById('blogs-grid');
    const featuredContainer = document.getElementById('featured-post-container');

    try {
      const res = await fetch('assets/data/blogs.json?v=' + Date.now());
      if (!res.ok) throw new Error('Failed to load blog database.');
      allBlogs = await res.json();

      renderFeaturedPost();
      renderBlogsGrid();
    } catch (err) {
      console.error('Blog load error:', err);
      if (grid) {
        grid.innerHTML = `
          <div class="col-span-full p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl">
            <p class="text-sm font-semibold text-slate-700">Unable to load blog articles at the moment.</p>
            <p class="text-xs text-slate-500 mt-1">Please refresh the page or check back shortly.</p>
          </div>
        `;
      }
    }
  }

  function setupFilters() {
    // Search input
    const searchInput = document.getElementById('blog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderBlogsGrid();
      });
    }

    // Category Buttons
    const categoryButtons = document.querySelectorAll('[data-blog-category]');
    categoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryButtons.forEach(b => {
          b.classList.remove('bg-blue-600', 'text-white', 'shadow-md');
          b.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
        });

        btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
        btn.classList.add('bg-blue-600', 'text-white', 'shadow-md');

        activeCategory = btn.getAttribute('data-blog-category');
        renderBlogsGrid();
      });
    });
  }

  function renderFeaturedPost() {
    const featuredContainer = document.getElementById('featured-post-container');
    if (!featuredContainer || allBlogs.length === 0) return;

    const featured = allBlogs.find(b => b.featured) || allBlogs[0];

    featuredContainer.innerHTML = `
      <article class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-300">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center gap-3">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                ${escapeHtml(featured.category)}
              </span>
              <span class="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i>
                ${escapeHtml(featured.readTime)}
              </span>
              <span class="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-slate-400"></i>
                ${escapeHtml(featured.date)}
              </span>
            </div>

            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 font-heading leading-tight hover:text-blue-600 transition-colors">
              <a href="blog-post.html?slug=${encodeURIComponent(featured.slug)}">
                ${escapeHtml(featured.title)}
              </a>
            </h2>

            <p class="text-sm text-slate-600 leading-relaxed">
              ${escapeHtml(featured.excerpt)}
            </p>

            <div class="pt-2 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img src="${escapeHtml(featured.authorAvatar || 'assets/images/curafy-logo-mark.png')}" alt="${escapeHtml(featured.author)}" class="w-10 h-10 rounded-full object-cover border border-slate-200">
                <div>
                  <div class="text-xs font-bold text-slate-900">${escapeHtml(featured.author)}</div>
                  <div class="text-[11px] text-slate-500">Curafy Growth Strategist</div>
                </div>
              </div>

              <a href="blog-post.html?slug=${encodeURIComponent(featured.slug)}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all">
                <span>Read Full Guide</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <a href="blog-post.html?slug=${encodeURIComponent(featured.slug)}" class="block relative rounded-2xl overflow-hidden shadow-lg group">
              <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)}" class="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-105" loading="eager">
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[11px] font-bold text-blue-700 shadow-sm">Featured</span>
            </a>
          </div>
        </div>
      </article>
    `;

    if (window.lucide) lucide.createIcons();
  }

  function renderBlogsGrid() {
    const grid = document.getElementById('blogs-grid');
    const emptyState = document.getElementById('blog-empty-state');
    if (!grid) return;

    let filtered = allBlogs.filter(b => {
      const matchCat = activeCategory === 'All' || b.category.toLowerCase() === activeCategory.toLowerCase();
      const matchSearch = !searchQuery || 
        b.title.toLowerCase().includes(searchQuery) || 
        b.excerpt.toLowerCase().includes(searchQuery) ||
        b.category.toLowerCase().includes(searchQuery);

      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map(post => `
      <article class="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <a href="blog-post.html?slug=${encodeURIComponent(post.slug)}" class="block relative h-48 overflow-hidden bg-slate-100 group">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy">
          <div class="absolute top-3 left-3">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 backdrop-blur-md text-blue-700 shadow-xs border border-slate-200">
              ${escapeHtml(post.category)}
            </span>
          </div>
        </a>

        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div class="space-y-2">
            <div class="flex items-center gap-3 text-[11px] text-slate-500">
              <span class="flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3 text-slate-400"></i> ${escapeHtml(post.readTime)}</span>
              <span>&bull;</span>
              <span>${escapeHtml(post.date)}</span>
            </div>

            <h3 class="font-heading font-bold text-lg text-slate-900 leading-snug hover:text-blue-600 transition-colors line-clamp-2">
              <a href="blog-post.html?slug=${encodeURIComponent(post.slug)}">
                ${escapeHtml(post.title)}
              </a>
            </h3>

            <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">
              ${escapeHtml(post.excerpt)}
            </p>
          </div>

          <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <img src="${escapeHtml(post.authorAvatar || 'assets/images/curafy-logo-mark.png')}" alt="${escapeHtml(post.author)}" class="w-7 h-7 rounded-full object-cover border border-slate-200">
              <span class="text-xs font-semibold text-slate-700">${escapeHtml(post.author)}</span>
            </div>

            <a href="blog-post.html?slug=${encodeURIComponent(post.slug)}" class="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
              <span>Read</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"></i>
            </a>
          </div>
        </div>
      </article>
    `).join('');

    if (window.lucide) lucide.createIcons();
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
})();
