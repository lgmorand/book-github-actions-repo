var gulp = require("gulp"), pug = require('gulp-pug-3');

gulp.task('pugToHtml', () => {
   return gulp.src('src/*.pug')
   .pipe(pug({
      pretty: true
   }))
   .pipe(gulp.dest('dest'));
 });


gulp.task('copy', () => {
   return gulp.src([
     "src/styles/*.*",
   ], {
     dot: true,
   })
   .pipe(gulp.dest('dest'));
 });

gulp.task('build', gulp.series('pugToHtml', 'copy'));