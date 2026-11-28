const { src, dest, series, parallel, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del = require('del');

// Видалення папки dist перед новою збіркою
function clean() {
  return del(['dist']);
}

// Копіювання HTML
function html() {
  return src('src/*.html').pipe(dest('dist'));
}

// SCSS -> CSS, оптимізація (cssnano), перейменування у style.min.css
function styles() {
  return src('src/scss/main.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(rename('style.css'))
    .pipe(dest('dist/css'))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/css'));
}

// Конкатенація JS-файлів у all.js, оптимізація (uglify), all.min.js
function scripts() {
  return src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(dest('dist/js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/js'));
}

// Оптимізація зображень
function images() {
  return src('src/img/**/*')
    .pipe(imagemin())
    .pipe(dest('dist/img'));
}

// Автоматичний перегляд файлів
function watcher() {
  watch('src/*.html', html);
  watch('src/scss/**/*.scss', styles);
  watch('src/js/*.js', scripts);
  watch('src/img/**/*', images);
}

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.watch = watcher;
exports.build = series(clean, parallel(html, styles, scripts, images));
exports.default = series(exports.build, watcher);